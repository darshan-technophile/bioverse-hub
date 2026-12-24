import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  Timestamp,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../lib/firebase';
import { GradeLevel } from '../data/ncertModelsData';

export interface StudyProgress {
  completedSelfChecks: string[];
  bestScore10: number;
  bestScore11: number;
  bestScore12: number;
  quizAttempts: number;
}

const DEFAULT_PROGRESS: StudyProgress = {
  completedSelfChecks: [],
  bestScore10: 0,
  bestScore11: 0,
  bestScore12: 0,
  quizAttempts: 0,
};

const PROGRESS_STORAGE_KEY = 'bioverse_study_progress_v1';

function loadLocalProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      completedSelfChecks: Array.isArray(parsed.completedSelfChecks)
        ? parsed.completedSelfChecks.filter((x) => typeof x === 'string').slice(0, 150)
        : [],
      bestScore10: Math.max(0, Math.min(100, Math.round(Number(parsed.bestScore10) || 0))),
      bestScore11: Math.max(0, Math.min(100, Math.round(Number(parsed.bestScore11) || 0))),
      bestScore12: Math.max(0, Math.min(100, Math.round(Number(parsed.bestScore12) || 0))),
      quizAttempts: Math.max(0, Math.min(100000, Math.round(Number(parsed.quizAttempts) || 0))),
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function saveLocalProgress(progress: StudyProgress) {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

function mergeProgress(a: StudyProgress, b: StudyProgress): StudyProgress {
  const checkSet = new Set([...a.completedSelfChecks, ...b.completedSelfChecks]);
  return {
    completedSelfChecks: Array.from(checkSet).slice(0, 150),
    bestScore10: Math.max(a.bestScore10, b.bestScore10),
    bestScore11: Math.max(a.bestScore11, b.bestScore11),
    bestScore12: Math.max(a.bestScore12, b.bestScore12),
    quizAttempts: Math.max(a.quizAttempts, b.quizAttempts),
  };
}

interface FirebaseContextValue {
  user: User | null;
  authReady: boolean;
  syncing: boolean;
  progress: StudyProgress;
  signInWithGoogle: () => Promise<User | null>;
  signOutUser: () => Promise<void>;
  toggleSelfCheck: (checkId: string) => void;
  recordQuizResult: (grade: GradeLevel, percentage: number) => void;
}

const FirebaseContext = createContext<FirebaseContextValue | null>(null);

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [progress, setProgress] = useState<StudyProgress>(() => loadLocalProgress());

  const hasCloudDocRef = useRef(false);
  const createdAtRef = useRef<Timestamp | null>(null);
  const syncTimerRef = useRef<number | null>(null);
  const userRef = useRef<User | null>(null);
  const progressRef = useRef<StudyProgress>(progress);

  useEffect(() => {
    progressRef.current = progress;
    saveLocalProgress(progress);
  }, [progress]);

  const flushProgressToCloud = useCallback(async (uid: string, next: StudyProgress) => {
    const path = `userProgress/${uid}`;
    setSyncing(true);
    try {
      const ref = doc(db, 'userProgress', uid);
      if (hasCloudDocRef.current && createdAtRef.current) {
        await setDoc(
          ref,
          {
            ownerId: uid,
            completedSelfChecks: next.completedSelfChecks.slice(0, 150),
            bestScore10: Math.round(next.bestScore10),
            bestScore11: Math.round(next.bestScore11),
            bestScore12: Math.round(next.bestScore12),
            quizAttempts: Math.round(next.quizAttempts),
            createdAt: createdAtRef.current,
            updatedAt: serverTimestamp(),
          },
          { merge: false }
        );
      } else {
        await setDoc(ref, {
          ownerId: uid,
          completedSelfChecks: next.completedSelfChecks.slice(0, 150),
          bestScore10: Math.round(next.bestScore10),
          bestScore11: Math.round(next.bestScore11),
          bestScore12: Math.round(next.bestScore12),
          quizAttempts: Math.round(next.quizAttempts),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        const snap = await getDoc(ref);
        if (snap.exists()) {
          hasCloudDocRef.current = true;
          createdAtRef.current = (snap.data().createdAt as Timestamp) ?? null;
        }
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    } finally {
      setSyncing(false);
    }
  }, []);

  const scheduleCloudSync = useCallback(
    (next: StudyProgress) => {
      const current = userRef.current;
      if (!current || !current.emailVerified) return;
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
      syncTimerRef.current = window.setTimeout(() => {
        flushProgressToCloud(current.uid, next).catch((err) => {
          console.error('Failed to sync study progress:', err);
        });
      }, 450);
    },
    [flushProgressToCloud]
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      userRef.current = nextUser;
      setUser(nextUser);
      hasCloudDocRef.current = false;
      createdAtRef.current = null;

      if (!nextUser || !nextUser.emailVerified) {
        setAuthReady(true);
        return;
      }

      // Load and merge per-user progress
      const path = `userProgress/${nextUser.uid}`;
      try {
        const ref = doc(db, 'userProgress', nextUser.uid);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const data = snap.data();
          hasCloudDocRef.current = true;
          createdAtRef.current = (data.createdAt as Timestamp) ?? null;
          const cloudProgress: StudyProgress = {
            completedSelfChecks: Array.isArray(data.completedSelfChecks)
              ? data.completedSelfChecks
              : [],
            bestScore10: Number(data.bestScore10) || 0,
            bestScore11: Number(data.bestScore11) || 0,
            bestScore12: Number(data.bestScore12) || 0,
            quizAttempts: Number(data.quizAttempts) || 0,
          };
          const merged = mergeProgress(progressRef.current, cloudProgress);
          setProgress(merged);
          // Push back only if local held newer items
          if (
            merged.completedSelfChecks.length > cloudProgress.completedSelfChecks.length ||
            merged.bestScore10 > cloudProgress.bestScore10 ||
            merged.bestScore11 > cloudProgress.bestScore11 ||
            merged.bestScore12 > cloudProgress.bestScore12 ||
            merged.quizAttempts > cloudProgress.quizAttempts
          ) {
            scheduleCloudSync(merged);
          }
        } else {
          // Initialize cloud doc lazily on first study interaction or if local progress exists
          const local = progressRef.current;
          if (
            local.completedSelfChecks.length > 0 ||
            local.quizAttempts > 0
          ) {
            scheduleCloudSync(local);
          }
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.GET, path);
      } finally {
        setAuthReady(true);
      }
    });

    return () => {
      unsubscribe();
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    };
  }, [scheduleCloudSync]);

  const signInWithGoogle = useCallback(async () => {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  }, []);

  const signOutUser = useCallback(async () => {
    if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    await signOut(auth);
  }, []);

  const toggleSelfCheck = useCallback(
    (checkId: string) => {
      setProgress((prev) => {
        const exists = prev.completedSelfChecks.includes(checkId);
        const completedSelfChecks = exists
          ? prev.completedSelfChecks.filter((id) => id !== checkId)
          : [...prev.completedSelfChecks, checkId].slice(0, 150);
        const next = { ...prev, completedSelfChecks };
        scheduleCloudSync(next);
        return next;
      });
    },
    [scheduleCloudSync]
  );

  const recordQuizResult = useCallback(
    (grade: GradeLevel, percentage: number) => {
      const clamped = Math.max(0, Math.min(100, Math.round(percentage)));
      setProgress((prev) => {
        const next: StudyProgress = {
          ...prev,
          bestScore10: grade === '10' ? Math.max(prev.bestScore10, clamped) : prev.bestScore10,
          bestScore11: grade === '11' ? Math.max(prev.bestScore11, clamped) : prev.bestScore11,
          bestScore12: grade === '12' ? Math.max(prev.bestScore12, clamped) : prev.bestScore12,
          quizAttempts: Math.min(100000, prev.quizAttempts + 1),
        };
        scheduleCloudSync(next);
        return next;
      });
    },
    [scheduleCloudSync]
  );

  return (
    <FirebaseContext.Provider
      value={{
        user,
        authReady,
        syncing,
        progress,
        signInWithGoogle,
        signOutUser,
        toggleSelfCheck,
        recordQuizResult,
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
};

export function useFirebase(): FirebaseContextValue {
  const ctx = useContext(FirebaseContext);
  if (!ctx) {
    throw new Error('useFirebase must be used inside FirebaseProvider');
  }
  return ctx;
}

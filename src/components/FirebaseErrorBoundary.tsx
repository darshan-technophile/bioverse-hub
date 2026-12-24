import React from 'react';
import { RotateCcw } from 'lucide-react';

interface State {
  hasError: boolean;
  message: string;
}

export class FirebaseErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    let display = 'An unexpected issue interrupted this view. Please reload to continue.';
    try {
      const parsed = JSON.parse(error.message) as { operationType?: string };
      if (parsed && parsed.operationType) {
        display = 'Could not complete the cloud request due to permissions or connectivity.';
      }
    } catch {
      // Standard non-Firestore error
    }
    return { hasError: true, message: display };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-none bg-[var(--color-ink)] text-[var(--color-paper)] p-8 border border-[var(--color-ochre)]/40 text-center">
            <h1 className="font-serif text-2xl font-bold mb-3">
              Something went wrong
            </h1>
            <p className="text-sm text-[var(--color-paper)]/85 leading-relaxed mb-6">
              {this.state.message}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-none bg-[var(--color-ochre)] text-[var(--color-ink-deep)] text-sm font-bold hover:bg-[var(--color-ochre-deep)] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reload BioVerse Hub
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

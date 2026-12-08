import React from 'react';
import { RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallbackTitle?: string;
  fallbackDescription?: string;
  reloadLabel?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Unexpected error',
    };
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('Study Hub ErrorBoundary caught error:', error, info);
  }

  handleReload = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  override render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F1E5] dark:bg-[#0D1117] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#FCF8F0] dark:bg-[#161B24] border border-[#DFD2BC] dark:border-[#2B3544] rounded-2xl p-6 text-center shadow-sm">
            <h2 className="hanzi-serif text-lg font-bold text-[#231A14] dark:text-slate-100">
              {this.props.fallbackTitle || 'Something went wrong'}
            </h2>
            <p className="text-sm text-[#5E4E40] dark:text-slate-300 mt-2">
              {this.props.fallbackDescription ||
                'An unexpected error occurred while rendering this study view.'}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-crimson-600 text-white text-sm font-semibold hover:bg-crimson-700 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{this.props.reloadLabel || 'Reload Study Hub'}</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

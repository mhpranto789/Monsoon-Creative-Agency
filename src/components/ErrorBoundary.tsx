import React, { type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  declare props: Readonly<ErrorBoundaryProps>;
  state: ErrorBoundaryState = { hasError: false };

  constructor(props: ErrorBoundaryProps) {
    super(props);
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Application error boundary caught:", error, info.componentStack);
  }

  private handleReload = () => {
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050505] text-white flex items-center justify-center px-6">
          <div className="max-w-md w-full border border-white/10 bg-[#0E0F12] p-8 text-center space-y-5">
            <span className="font-mono text-xs uppercase tracking-widest text-[#e83e27] font-bold block">
              Alt DOT Creative
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Something went wrong.
            </h1>
            <p className="font-sans text-sm text-gray-400 font-light leading-relaxed">
              An unexpected error interrupted this page. Reload to return to the
              homepage safely.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="w-full sm:w-auto px-6 py-3 bg-[#e83e27] hover:bg-[#c92f1b] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Return to Home
              </button>
              <a
                href="https://wa.me/8801310577702"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/15 text-white text-xs font-mono uppercase tracking-wider transition-colors"
              >
                Contact Support
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

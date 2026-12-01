import React, { Component, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Error desconegut en carregar la web.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F4F5F7] text-[#111215] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-[#E4E7EC] border border-[#CBD2DC] rounded-2xl p-6 space-y-4 text-center">
            <h1 className="text-lg font-bold text-[#111215]">
              No s'ha pogut carregar l'aplicació
            </h1>
            <p className="text-xs text-[#4B5563] break-words">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-[#E10600] hover:bg-[#C40500] text-[#FFFFFF] text-xs font-bold uppercase tracking-wider rounded-lg cursor-pointer"
            >
              Recarregar pàgina
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);

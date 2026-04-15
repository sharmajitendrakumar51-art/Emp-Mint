import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
          <div className="bg-white p-8 rounded-xl shadow-xl max-w-2xl w-full border border-red-100">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Something went wrong</h1>
            <div className="bg-red-50 p-4 rounded-lg mb-6 border border-red-100">
              <p className="text-red-800 font-mono text-sm break-all">
                {this.state.error && this.state.error.toString()}
              </p>
            </div>
            <div className="text-gray-600 text-sm mb-6">
              <p className="mb-2">Please try refreshing the page. If the problem persists, check the console for more details.</p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors font-semibold"
            >
              Refresh Page
            </button>
            
            <details className="mt-6 text-xs text-gray-400">
              <summary className="cursor-pointer mb-2">Stack Trace</summary>
              <pre className="whitespace-pre-wrap font-mono bg-gray-100 p-4 rounded overflow-auto max-h-64">
                {this.state.errorInfo && this.state.errorInfo.componentStack}
              </pre>
            </details>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

import { Component } from 'react';
import './ErrorBoundary.css';

/**
 * React has no hook-based equivalent for error boundaries (getDerivedStateFromError /
 * componentDidCatch only exist on class components), so this is the one intentional
 * exception to the "functional components only" rule — it's a framework constraint,
 * not a design choice.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('Nova dashboard crashed:', error, info);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Something went wrong.</h2>
          <p>The panel hit an unexpected error. You can try reloading it below.</p>
          <button className="error-boundary__retry" onClick={this.handleRetry}>
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;

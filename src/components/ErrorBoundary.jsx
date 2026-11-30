import React from 'react';
import Icon from './Icon.jsx';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/admin/dashboard';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="screen" style={{ padding: '40px 24px', textAlign: 'center', justifyContent: 'center' }}>
          <div style={{ marginBottom: '24px', color: '#dc2626' }}>
            <Icon name="alert-circle" size={64} />
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '12px' }}>Something went wrong</h1>
          <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '32px' }}>
            The application encountered a runtime error and could not continue.
          </p>
          <div style={{
            background: '#f8fafc',
            padding: '16px',
            borderRadius: '12px',
            fontSize: '12px',
            textAlign: 'left',
            fontFamily: 'monospace',
            marginBottom: '32px',
            maxHeight: '200px',
            overflow: 'auto',
            border: '1px solid #e2e8f0',
            color: '#475569'
          }}>
            {this.state.error?.toString()}
          </div>
          <button
            className="reg-btn"
            onClick={this.handleReset}
            style={{ width: '100%' }}
          >
            Recover and Return Home
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

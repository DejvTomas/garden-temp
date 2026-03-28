import { Component, type ReactNode } from 'react'

type ErrorBoundaryFallbackProps = {
  error: Error
  resetErrorBoundary: () => void
}

type ErrorBoundaryProps = {
  children: ReactNode
  onReset?: () => void
  fallbackRender: (props: ErrorBoundaryFallbackProps) => ReactNode
}

type ErrorBoundaryState = {
  error: Error | null
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    error: null,
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return {
      error: error instanceof Error ? error : new Error('Unexpected app error'),
    }
  }

  resetErrorBoundary = () => {
    this.setState({ error: null })
    this.props.onReset?.()
  }

  render() {
    if (this.state.error) {
      return this.props.fallbackRender({
        error: this.state.error,
        resetErrorBoundary: this.resetErrorBoundary,
      })
    }

    return this.props.children
  }
}

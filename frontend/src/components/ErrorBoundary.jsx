
import React, { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)

    this.state = {
      hasError: false
    }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true
    }
  }

  componentDidCatch(error, info) {
    console.error('Inventory Management Error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
          <div className="rounded-xl bg-white p-8 text-center shadow-lg">
            <h2 className="mb-3 text-2xl font-bold text-red-600">
              Something went wrong!
            </h2>

            <p className="mb-4 text-gray-600">
              Sorry, an unexpected error occurred.
              Please refresh the page and try again.
            </p>

            <button
              onClick={() => window.location.reload()}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
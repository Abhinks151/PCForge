import { Component, type ReactNode } from "react";
import { Box, Text, Button } from "@chakra-ui/react";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown, errorInfo: unknown) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <Box
            borderWidth="1px"
            borderRadius="lg"
            p={5}
            textAlign="center"
            bg="red.50"
          >
            <Text fontWeight="bold" color="red.500" mb={2}>
              Something went wrong
            </Text>
            <Text fontSize="sm" color="gray.600" mb={4}>
              Unable to load this product.
            </Text>
            <Button size="sm" onClick={this.handleRetry}>
              Retry
            </Button>
          </Box>
        )
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

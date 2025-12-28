import NotFound from "@/pages/404";
import { userState } from "@/state";
import { NotifiableError } from "@/utils/errors";
import { useSetAtom } from "jotai";
import * as React from "react";
import toast from "react-hot-toast";

interface ErrorBoundaryProps {
  children?: React.ReactNode;
}

interface ErrorBoundaryState {
  error: unknown;
}

class ErrorBoundaryImpl extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    error: null,
  };

  static getDerivedStateFromError(error: unknown) {
    return { error };
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo) {
    console.warn("ErrorBoundary caught:", error, info);
  }

  render() {
    if (this.state.error) {
      return <ErrorBoundaryFallback error={this.state.error} />;
    }

    return this.props.children;
  }
}

function ErrorBoundaryFallback({ error }: { error: unknown }) {
  const resetUser = useSetAtom(userState);

  React.useEffect(() => {
    if (error instanceof NotifiableError) {
      toast.error(error.message);
      resetUser();
    } else {
      console.warn({ error });
    }
  }, [error, resetUser]);

  return <NotFound noToast />;
}

export { ErrorBoundaryImpl as ErrorBoundary };

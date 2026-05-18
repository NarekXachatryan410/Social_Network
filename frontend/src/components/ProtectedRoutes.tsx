import { useEffect, useState, type ReactElement, type ReactNode } from 'react';
import { authService } from '../services/authService';
import { Navigate } from 'react-router-dom';
import Spinner from './ui/Spinner';

type ProtectedRoutesProps = {
  children: ReactNode;
};

type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

export function ProtectedRoute({
  children,
}: ProtectedRoutesProps): ReactElement {
  const [authStatus, setAuthStatus] = useState<AuthStatus>('loading');

  useEffect(() => {
    authService.verify()
      .then((user) => {
        if (user?._id) {
          setAuthStatus('authenticated');
          return;
        }

        setAuthStatus('unauthenticated');
      })
      .catch(() => {
        setAuthStatus('unauthenticated');
      });
  }, []);

  if (authStatus === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner size={50} />
      </div>
    );
  }

  if (authStatus === 'unauthenticated') {
    return <Navigate to="/signin" />;
  }

  return <>{children}</>;
}

import type { ReactNode } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './features/auth/AuthContext';
import LoginPage from './features/auth/LoginPage';
import Layout from './components/Layout';
import ComingSoon from './components/ComingSoon';
import { isFirebaseConfigured } from './lib/firebase';

function Centered({ children }: { children: ReactNode }) {
  return <div className="flex min-h-screen items-center justify-center p-6 text-center">{children}</div>;
}

function Dashboard() {
  const { profile } = useAuth();
  return (
    <div>
      <h1 className="text-2xl font-semibold">Welcome, {profile?.displayName}</h1>
      <p className="mt-2 text-slate-500">
        Dashboard comes next: my engagements, today's timesheet, upcoming deadlines.
      </p>
    </div>
  );
}

function AppRoutes() {
  const { user, profile, loading, signOut } = useAuth();

  if (loading) return <Centered>Loading...</Centered>;
  if (!user) return <LoginPage />;

  if (!profile || profile.status !== 'Active') {
    return (
      <Centered>
        <div>
          <p className="mb-3">Your account is not set up yet. Please ask an administrator.</p>
          <button onClick={signOut} className="text-sm underline">
            Sign out
          </button>
        </div>
      </Centered>
    );
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="engagements" element={<ComingSoon title="Engagements" />} />
        <Route path="clients" element={<ComingSoon title="Clients" />} />
        <Route path="timesheet" element={<ComingSoon title="Timesheet" />} />
        <Route path="leave" element={<ComingSoon title="Leave" />} />
        <Route path="calendar" element={<ComingSoon title="Calendar" />} />
        <Route path="staff" element={<ComingSoon title="Staff" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  if (!isFirebaseConfigured) {
    return (
      <Centered>
        <div className="max-w-md">
          <h1 className="mb-2 text-xl font-semibold">Firebase is not configured</h1>
          <p className="text-slate-600">
            Copy <code>.env.example</code> to <code>.env.local</code> and fill in the values from your test
            Firebase project, then restart the dev server.
          </p>
        </div>
      </Centered>
    );
  }

  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

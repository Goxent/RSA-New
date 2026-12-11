import { NavLink, Outlet } from 'react-router-dom';
import {
  Building2,
  CalendarDays,
  ClipboardCheck,
  Clock,
  LayoutDashboard,
  LogOut,
  Plane,
  Users,
} from 'lucide-react';
import { hasRole, useAuth } from '../features/auth/AuthContext';
import type { Role } from '../types';

const NAV: { to: string; label: string; icon: typeof Clock; min: Role }[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, min: 'STAFF' },
  { to: '/engagements', label: 'Engagements', icon: ClipboardCheck, min: 'STAFF' },
  { to: '/clients', label: 'Clients', icon: Building2, min: 'STAFF' },
  { to: '/timesheet', label: 'Timesheet', icon: Clock, min: 'STAFF' },
  { to: '/leave', label: 'Leave', icon: Plane, min: 'STAFF' },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays, min: 'STAFF' },
  { to: '/staff', label: 'Staff', icon: Users, min: 'ADMIN' },
];

export default function Layout() {
  const { profile, signOut } = useAuth();

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-56 shrink-0 flex-col border-r border-slate-200 bg-white">
        <div className="px-4 py-5 text-lg font-semibold">RSA</div>
        <nav className="flex-1 space-y-1 px-2">
          {NAV.filter((item) => hasRole(profile?.role, item.min)).map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                  isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-slate-200 p-3">
          <p className="truncate text-sm font-medium">{profile?.displayName}</p>
          <p className="mb-2 text-xs text-slate-500">{profile?.role}</p>
          <button
            onClick={signOut}
            className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900"
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </aside>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}

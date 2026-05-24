import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const citizenLinks = [
  { to: '/dashboard', label: 'My Complaints', icon: '📋' },
  { to: '/submit', label: 'Submit Complaint', icon: '✍️' },
];
const adminLinks = [
  { to: '/admin', label: 'All Complaints', icon: '🗂️' },
  { to: '/analytics', label: 'Analytics', icon: '📊' },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = user?.is_admin ? adminLinks : citizenLinks;

  const handleLogout = () => { logout(); navigate('/'); };

  return (
    <aside className="w-64 min-h-screen glass border-r border-white/5 flex flex-col fixed left-0 top-0 z-30">
      <div className="tricolor-bar" />
      <div className="p-5 border-b border-white/5">

        <Link to="/" className="flex items-center gap-2 mb-4 hover:opacity-80 transition-opacity">
          <span className="text-xl">🏛️</span>
          <span className="font-bold text-white font-syne">Gov<span className="text-orange-400">Connect</span></span>
        </Link>

        <div className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white font-bold text-sm">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
            <p className="text-xs text-white/40">{user?.is_admin ? '👑 Admin' : '👤 Citizen'}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {links.map(({ to, label, icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
            ${isActive ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' : 'text-white/60 hover:text-white hover:bg-white/5'}`
          }>
            <span>{icon}</span>{label}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-red-400/70 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200">
          <span>🚪</span> Logout
        </button>
      </div>
    </aside>
  );
}

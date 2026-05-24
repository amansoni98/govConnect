import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user } = useAuth();

  return (
    <nav className="glass border-b border-white/5 sticky top-0 z-40">
      <div className="tricolor-bar" />
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-xl">🏛️</span>
          <span className="font-bold text-white font-syne text-lg">Gov<span className="text-orange-400">Connect</span></span>
        </Link>
        <div className="flex gap-3">
          {user ? (
            <Link to={user.is_admin ? '/admin' : '/dashboard'} className="btn-primary text-sm py-2 px-4">
              Dashboard →
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn-secondary text-sm py-2 px-4">Login</Link>
              <Link to="/register" className="btn-primary text-sm py-2 px-4">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

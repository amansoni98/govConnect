import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import Navbar from '../components/Navbar';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.login(form);
      if (res.error) { setError(res.error); return; }
      login(res.user);
      navigate(res.user.is_admin ? '/admin' : '/dashboard');
    } catch {
      setError('Network error. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)] px-4">
        <div className="w-full max-w-md">
          <div className="glass-card p-8">
            <div className="text-center mb-8">
              <span className="text-4xl block mb-3">🏛️</span>
              <h1 className="text-2xl font-bold text-white font-syne">Welcome Back</h1>
              <p className="text-sm text-white/40 mt-1">Sign in to your GovConnect account</p>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg p-3 mb-5">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm text-white/60 mb-1.5 block">Email Address</label>
                <input type="email" required placeholder="you@example.com" className="input-field"
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <label className="text-sm text-white/60 mb-1.5 block">Password</label>
                <input type="password" required placeholder="••••••••" className="input-field"
                  value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full py-3 mt-2">
                {loading ? 'Signing in…' : 'Sign In'}
              </button>
            </form>

            <p className="text-center text-sm text-white/40 mt-6">
              No account? <Link to="/register" className="text-orange-400 hover:underline">Register here</Link>
            </p>

            <div className="mt-4 p-3 bg-white/5 rounded-lg text-xs text-white/30 text-center">
              Admin: admin@gov.in / admin123
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

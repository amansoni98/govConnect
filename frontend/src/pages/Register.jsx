import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import Navbar from '../components/Navbar';

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const res = await api.register(form);
      if (res.error) { setError(res.error); return; }
      login(res.user);
      navigate('/dashboard');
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
              <span className="text-4xl block mb-3">📝</span>
              <h1 className="text-2xl font-bold text-white font-syne">Create Account</h1>
              <p className="text-sm text-white/40 mt-1">Join GovConnect as a citizen</p>
            </div>

            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg p-3 mb-5">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm text-white/60 mb-1.5 block">Full Name</label>
                <input type="text" required placeholder="Rahul Sharma" className="input-field"
                  value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="text-sm text-white/60 mb-1.5 block">Email Address</label>
                <input type="email" required placeholder="you@example.com" className="input-field"
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <label className="text-sm text-white/60 mb-1.5 block">Password</label>
                <input type="password" required placeholder="Min. 6 characters" className="input-field"
                  value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full py-3 mt-2">
                {loading ? 'Creating Account…' : 'Create Account'}
              </button>
            </form>

            <p className="text-center text-sm text-white/40 mt-6">
              Already registered? <Link to="/login" className="text-orange-400 hover:underline">Login here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

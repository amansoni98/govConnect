import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import Sidebar from '../components/Sidebar';
import ImageUploader from '../components/ImageUploader';

export default function SubmitComplaint() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '' });
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.title.trim() || !form.description.trim()) {
      setError('Title and description are required'); return;
    }
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('description', form.description);
      fd.append('user_id', user.id);
      if (image) fd.append('image', image);

      const res = await api.submitComplaint(fd);
      if (res.error) { setError(res.error); return; }
      setResult(res.complaint);
      setForm({ title: '', description: '' });
      setImage(null);
    } catch {
      setError('Network error. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="ml-64 flex-1 p-8 max-w-2xl">
        <h1 className="text-2xl font-bold text-white font-syne mb-2">Submit Complaint</h1>
        <p className="text-sm text-white/40 mb-8">AI will automatically assign your complaint to the correct department.</p>

        {result ? (
          <div className="glass-card p-6 text-center animate-fade-in">
            <span className="text-5xl block mb-4">✅</span>
            <h2 className="text-xl font-bold text-white font-syne mb-2">Complaint Submitted!</h2>
            <p className="text-white/60 mb-4">
              Auto-assigned to: <span className="text-orange-400 font-semibold">{result.department}</span>
            </p>
            <p className="text-xs text-white/30 mb-6">Complaint ID: #{result.id}</p>
            <div className="flex gap-3 justify-center">
              <button onClick={() => setResult(null)} className="btn-primary">Submit Another</button>
              <button onClick={() => navigate('/dashboard')} className="btn-secondary">View My Complaints</button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="glass-card p-6 space-y-5">
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg p-3">{error}</div>
            )}

            <div>
              <label className="text-sm text-white/60 mb-1.5 block">Complaint Title *</label>
              <input type="text" required placeholder="e.g. Large pothole on MG Road" className="input-field"
                value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            </div>

            <div>
              <label className="text-sm text-white/60 mb-1.5 block">Description *</label>
              <textarea rows={5} required placeholder="Describe your complaint in detail..." className="input-field resize-none"
                value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
            </div>

            <div>
              <label className="text-sm text-white/60 mb-1.5 block">Attach Image (optional)</label>
              <ImageUploader file={image} onChange={setImage} />
            </div>

            <div className="flex items-center gap-3 p-3 bg-orange-500/5 border border-orange-500/20 rounded-xl">
              <span className="text-xl">🤖</span>
              <p className="text-xs text-orange-300/70">AI will automatically detect and assign the relevant department based on your complaint text.</p>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? 'Submitting…' : 'Submit Complaint'}
            </button>
          </form>
        )}
      </main>
    </div>
  );
}

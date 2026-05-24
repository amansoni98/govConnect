import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import Sidebar from '../components/Sidebar';
import ComplaintCard from '../components/ComplaintCard';

const STATUSES = ['All', 'Pending', 'Ongoing', 'Completed'];

export default function Dashboard() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [status, setStatus] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    api.getUserComplaints(user.id, status !== 'All' ? status : undefined)
      .then(data => setComplaints(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }, [user, status]);

  const handleDelete = (id) => setComplaints(c => c.filter(x => x.id !== id));
  const handleUpdate = (id, updates) =>
    setComplaints(c => c.map(x => x.id === id ? { ...x, ...updates } : x));

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold text-white font-syne">My Complaints</h1>
          <Link to="/submit" className="btn-primary text-sm py-2 px-4">+ New Complaint</Link>
        </div>
        <p className="text-sm text-white/40 mb-6">Track and manage your submitted complaints</p>

        {/* Status filters */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {STATUSES.map(s => (
            <button key={s} onClick={() => setStatus(s)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200
              ${status === s ? 'bg-orange-500 text-white' : 'bg-white/5 text-white/50 hover:text-white hover:bg-white/10'}`}>
              {s}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20 text-white/30">Loading…</div>
        ) : complaints.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <span className="text-5xl block mb-4">📭</span>
            <h3 className="text-lg font-semibold text-white font-syne mb-2">No complaints found</h3>
            <p className="text-sm text-white/40 mb-6">
              {status !== 'All' ? `No ${status} complaints.` : "You haven't submitted any complaints yet."}
            </p>
            <Link to="/submit" className="btn-primary">Submit Your First Complaint</Link>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {complaints.map(c => (
              <ComplaintCard key={c.id} complaint={c} onDelete={handleDelete} onUpdate={handleUpdate} isAdmin={false} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

import { useState, useEffect, useCallback } from 'react';
import api from '../api';
import Sidebar from '../components/Sidebar';
import ComplaintCard from '../components/ComplaintCard';

const STATUSES = ['All', 'Pending', 'Ongoing', 'Completed'];
const DEPARTMENTS = [
  'All','Public Works Department','Electricity Department','Water Department',
  'Health Department','Education Department','Transport Department',
  'Law & Order','Revenue Department','General Administration'
];

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');
  const [department, setDepartment] = useState('All');
  const [loading, setLoading] = useState(true);

  const fetchAll = useCallback(() => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (status !== 'All') params.status = status;
    if (department !== 'All') params.department = department;
    api.getAllComplaints(params)
      .then(data => setComplaints(Array.isArray(data) ? data : []))
      .finally(() => setLoading(false));
  }, [search, status, department]);

  useEffect(() => {
    const t = setTimeout(fetchAll, 300);
    return () => clearTimeout(t);
  }, [fetchAll]);

  const handleDelete = (id) => setComplaints(c => c.filter(x => x.id !== id));
  const handleUpdate = (id, updates) =>
    setComplaints(c => c.map(x => x.id === id ? { ...x, ...updates } : x));

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        <h1 className="text-2xl font-bold text-white font-syne mb-2">Admin Dashboard</h1>
        <p className="text-sm text-white/40 mb-6">Manage all citizen complaints across departments</p>

        {/* Filters */}
        <div className="glass-card p-4 mb-6 flex flex-wrap gap-3 items-end">
          <div className="flex-1 min-w-[200px]">
            <label className="text-xs text-white/50 mb-1 block">Search</label>
            <input type="text" placeholder="Title, citizen, department…" className="input-field text-sm"
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1 block">Status</label>
            <select className="input-field text-sm w-36" value={status} onChange={e => setStatus(e.target.value)}>
              {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-white/50 mb-1 block">Department</label>
            <select className="input-field text-sm w-52" value={department} onChange={e => setDepartment(e.target.value)}>
              {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>

        <p className="text-xs text-white/30 mb-4">{complaints.length} complaint{complaints.length !== 1 ? 's' : ''} found</p>

        {loading ? (
          <div className="text-center py-20 text-white/30">Loading…</div>
        ) : complaints.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <span className="text-5xl block mb-4">🔍</span>
            <p className="text-white/40">No complaints match your filters.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {complaints.map(c => (
              <ComplaintCard key={c.id} complaint={c} onDelete={handleDelete} onUpdate={handleUpdate} isAdmin={true} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

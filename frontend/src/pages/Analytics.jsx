import { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import api from '../api';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';

const COLORS = ['#FF9933','#138808','#3b82f6','#a855f7','#ec4899','#14b8a6','#f59e0b','#ef4444','#6366f1'];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-navy-800 border border-white/10 rounded-lg p-3 text-xs">
      <p className="text-white/60 mb-1">{label}</p>
      <p className="text-orange-400 font-semibold">{payload[0].value} complaints</p>
    </div>
  );
};

export default function Analytics() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getStats().then(data => { setStats(data); setLoading(false); });
  }, []);

  if (loading) return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="ml-64 flex-1 p-8 flex items-center justify-center">
        <p className="text-white/30">Loading analytics…</p>
      </main>
    </div>
  );

  const resolutionRate = stats?.resolution_rate ?? 0;

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        <h1 className="text-2xl font-bold text-white font-syne mb-2">Analytics</h1>
        <p className="text-sm text-white/40 mb-8">System-wide complaint statistics and trends</p>

        {/* Stat cards */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
          <StatCard title="Total Complaints" value={stats.total} icon="📋" color="saffron" />
          <StatCard title="Pending" value={stats.pending} icon="⏳" color="yellow" />
          <StatCard title="Ongoing" value={stats.ongoing} icon="🔄" color="blue" />
          <StatCard title="Completed" value={stats.completed} icon="✅" color="green" />
        </div>

        {/* Resolution rate */}
        <div className="glass-card p-5 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider font-syne">Resolution Rate</h3>
            <span className="text-2xl font-bold text-green-400 font-syne">{resolutionRate}%</span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-600 to-green-400 rounded-full transition-all duration-1000"
              style={{ width: `${resolutionRate}%` }}
            />
          </div>
          <p className="text-xs text-white/30 mt-2">{stats.completed} of {stats.total} complaints resolved</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Bar chart */}
          <ChartCard title="Complaints by Department">
            {stats.by_department?.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={stats.by_department} margin={{ top: 5, right: 5, bottom: 60, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="department" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }}
                    angle={-40} textAnchor="end" interval={0} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} allowDecimals={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {stats.by_department.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : <p className="text-center text-white/30 py-12 text-sm">No data yet</p>}
          </ChartCard>

          {/* Line chart */}
          <ChartCard title="Monthly Trends (Last 6 Months)">
            {stats.monthly_trends?.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={stats.monthly_trends} margin={{ top: 5, right: 20, bottom: 10, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} />
                  <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} allowDecimals={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="count" stroke="#FF9933" strokeWidth={2}
                    dot={{ fill: '#FF9933', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : <p className="text-center text-white/30 py-12 text-sm">No data yet</p>}
          </ChartCard>
        </div>

        {/* Department table */}
        <ChartCard title="Department Breakdown">
          {stats.by_department?.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-2 text-white/40 font-medium">#</th>
                    <th className="text-left py-2 text-white/40 font-medium">Department</th>
                    <th className="text-right py-2 text-white/40 font-medium">Complaints</th>
                    <th className="text-right py-2 text-white/40 font-medium">Share</th>
                  </tr>
                </thead>
                <tbody>
                  {[...stats.by_department].sort((a, b) => b.count - a.count).map((row, i) => (
                    <tr key={row.department} className="border-b border-white/5 hover:bg-white/3">
                      <td className="py-2.5 text-white/30">{i + 1}</td>
                      <td className="py-2.5 text-white/80">
                        <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ background: COLORS[i % COLORS.length] }} />
                        {row.department}
                      </td>
                      <td className="py-2.5 text-right text-white font-semibold">{row.count}</td>
                      <td className="py-2.5 text-right text-white/40">
                        {stats.total > 0 ? Math.round(row.count / stats.total * 100) : 0}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p className="text-center text-white/30 py-6 text-sm">No complaints submitted yet</p>}
        </ChartCard>
      </main>
    </div>
  );
}

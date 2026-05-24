export default function StatCard({ title, value, icon, color = 'saffron', sub }) {
  const colors = {
    saffron: 'from-orange-500/20 to-orange-600/5 border-orange-500/20 text-orange-400',
    blue:    'from-blue-500/20 to-blue-600/5 border-blue-500/20 text-blue-400',
    green:   'from-green-500/20 to-green-600/5 border-green-500/20 text-green-400',
    yellow:  'from-yellow-500/20 to-yellow-600/5 border-yellow-500/20 text-yellow-400',
  };
  return (
    <div className={`glass-card p-5 bg-gradient-to-br ${colors[color]} animate-fade-in`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium text-white/50 uppercase tracking-wider mb-1">{title}</p>
          <p className="text-3xl font-bold text-white font-syne">{value}</p>
          {sub && <p className="text-xs text-white/40 mt-1">{sub}</p>}
        </div>
        <span className="text-2xl">{icon}</span>
      </div>
    </div>
  );
}

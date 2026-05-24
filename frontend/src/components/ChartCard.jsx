export default function ChartCard({ title, children }) {
  return (
    <div className="glass-card p-5">
      <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4 font-syne">{title}</h3>
      {children}
    </div>
  );
}

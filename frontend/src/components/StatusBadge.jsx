export default function StatusBadge({ status }) {
  const styles = {
    Pending:   'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Ongoing:   'bg-blue-500/20 text-blue-400 border-blue-500/30',
    Completed: 'bg-green-500/20 text-green-400 border-green-500/30',
  };
  const dots = {
    Pending: 'bg-yellow-400',
    Ongoing: 'bg-blue-400',
    Completed: 'bg-green-400',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${styles[status] || styles.Pending}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dots[status] || dots.Pending}`} />
      {status}
    </span>
  );
}

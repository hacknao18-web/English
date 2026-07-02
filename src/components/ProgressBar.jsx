export default function ProgressBar({ value = 0, height = "h-2" }) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div className={`progress-track ${height}`} aria-label={`Tiến độ ${safeValue}%`}>
      <div className="progress-fill" style={{ width: `${safeValue}%` }} />
    </div>
  );
}

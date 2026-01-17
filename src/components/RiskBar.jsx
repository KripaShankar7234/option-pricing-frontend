export default function RiskBar({ label, value }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between mb-1 text-sm">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="w-full h-2 rounded bg-slate-200 dark:bg-slate-700">
        <div
          className="h-2 bg-blue-500 rounded"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

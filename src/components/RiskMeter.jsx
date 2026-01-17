export default function RiskMeter({ label, value, color }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1 text-sm font-medium">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-700">
        <div
          className={`h-3 rounded-full ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

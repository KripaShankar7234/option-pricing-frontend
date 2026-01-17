export default function GreeksTable({ delta, theta, vega }) {
  return (
    <div className="p-6 bg-white shadow-md rounded-2xl dark:bg-slate-800">
      <h3 className="mb-4 font-semibold">Option Greeks</h3>

      <div className="space-y-3">
        <div className="flex justify-between">
          <span>Delta</span>
          <span className="font-semibold">{delta}</span>
        </div>
        <div className="flex justify-between">
          <span>Theta</span>
          <span className="font-semibold">{theta}</span>
        </div>
        <div className="flex justify-between">
          <span>Vega</span>
          <span className="font-semibold">{vega}</span>
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-400">
        Risk sensitivity metrics
      </p>
    </div>
  );
}

export default function PriceCard({ modelPrice }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h3 className="text-sm text-slate-500">Model Price</h3>
      <p className="text-3xl font-bold text-primary mt-2">
        ${modelPrice}
      </p>
      <p className="text-xs text-slate-400 mt-1">
        Black–Scholes Fair Value
      </p>
    </div>
  );
}

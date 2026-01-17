import { Link } from "react-router-dom";

export default function Recommendation() {
  return (
    <div className="min-h-screen p-8 bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white">

      {/* Header */}
      <div className="p-6 text-white shadow rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600">
        <h1 className="text-2xl font-bold">Executive Recommendation</h1>
        <p className="mt-1 text-sm">
          Strategy guidance based on option pricing, Greeks, and volatility
          regime
        </p>
      </div>

      {/* Executive Summary */}
      <div className="p-4 mt-6 border-l-4 border-indigo-500 rounded bg-indigo-50 dark:bg-slate-800">
        <h2 className="font-semibold text-indigo-700 dark:text-indigo-400">
          Executive Summary
        </h2>
        <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
          Analysis indicates that the option is moderately expensive, driven by
          elevated implied volatility relative to historical levels.
        </p>
      </div>

      {/* Main Content */}
      <div className="p-6 mt-6 bg-white shadow rounded-xl dark:bg-slate-800">

        <h2 className="mb-2 text-lg font-semibold">Market Assessment</h2>
        <p className="text-slate-600 dark:text-slate-300">
          AAPL call options are trading above their theoretical value, suggesting
          heightened market uncertainty and volatility risk premium.
        </p>

        <h2 className="mt-4 mb-2 text-lg font-semibold">
          Recommended Strategy
        </h2>
        <ul className="space-y-1 list-disc list-inside text-slate-600 dark:text-slate-300">
          <li>Adopt a delta-neutral premium selling strategy</li>
          <li>Avoid outright directional exposure to the underlying</li>
          <li>Actively monitor Delta and Vega on a daily basis</li>
        </ul>

        <h2 className="mt-4 mb-2 text-lg font-semibold">Why This Works</h2>
        <ul className="space-y-1 list-disc list-inside text-slate-600 dark:text-slate-300">
          <li>Implied volatility exceeds historical volatility</li>
          <li>Theta decay benefits option sellers over time</li>
          <li>Risk is measurable and hedgeable using Greeks</li>
        </ul>

        <h2 className="mt-4 mb-2 text-lg font-semibold">Bottom Line</h2>
        <p className="text-slate-600 dark:text-slate-300">
          Treat volatility as a tradable asset rather than a risk, and maintain
          disciplined hedge management to protect capital.
        </p>

        {/* Navigation */}
        <Link
          to="/"
          className="inline-block px-5 py-2 mt-6 text-white rounded bg-slate-900 hover:bg-slate-700"
        >
          ← Back to Dashboard
        </Link>
      </div>

      {/* Footer */}
      <div className="mt-10 text-xs text-center text-slate-500">
        Prepared for academic / hackathon evaluation · Data source: Yahoo Finance
      </div>
    </div>
  );
}

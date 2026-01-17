import { useEffect, useState } from "react";
import { getOptionData } from "../services/api";
import GreeksChart from "../components/GreeksChart";
import ScenarioChart from "../components/ScenarioChart";
import RiskMeter from "../components/RiskMeter";


export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    getOptionData().then(setData);
  }, []);

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-lg font-semibold">Loading analytics...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100">

      {/* Page Title */}
      <h1 className="mb-2 text-3xl font-bold">
        Option Pricing & Risk Dashboard
      </h1>

      {/* Strategy Badge */}
      <span className="inline-block px-4 py-1 mb-6 text-sm text-green-700 bg-green-100 rounded-full dark:bg-green-900 dark:text-green-300">
        Recommended Strategy: Delta-Neutral Premium Selling
      </span>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card title="Model Price" value={`$${data.model_price}`} />
        <Card title="Delta" value={data.delta} />
        <Card title="Theta" value={data.theta} />
        <Card title="Vega" value={data.vega} />
      </div>

      {/* Key Insight */}
      <div className="p-4 mt-6 border-l-4 border-blue-500 rounded-xl bg-blue-50 dark:bg-slate-800">
        <h3 className="font-semibold text-blue-700 dark:text-blue-400">
          Key Insight
        </h3>
        <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
          Option is trading above fair value due to elevated implied volatility.
          Returns improve when volatility is monetized rather than taking
          directional exposure.
        </p>
      </div>

      {/* Charts */}
      <div className="grid gap-6 mt-10 md:grid-cols-2">
        <GreeksChart data={data} />
        <ScenarioChart />
      </div>
      {/* Risk Meter */}
<div className="p-6 mt-8 bg-white shadow dark:bg-slate-800 rounded-xl">
  <h2 className="mb-4 text-xl font-semibold">Risk Exposure Overview</h2>

  <RiskMeter label="Delta Risk" value={48} color="bg-blue-500" />
  <RiskMeter label="Volatility (Vega) Risk" value={65} color="bg-purple-500" />
  <RiskMeter label="Time Decay (Theta Benefit)" value={30} color="bg-green-500" />

  <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
    Overall risk profile is controlled and suitable for a delta-neutral strategy.
  </p>
</div>


      {/* Risk Summary */}
      <div className="p-6 mt-8 bg-white shadow dark:bg-slate-800 rounded-xl">
        <h2 className="mb-2 text-xl font-semibold">Risk Summary</h2>
        <ul className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
          <li>• Delta risk is moderate and hedgeable</li>
          <li>• Vega exposure benefits from volatility contraction</li>
          <li>• Theta decay works in favor of the position</li>
        </ul>
      </div>

      {/* Footer */}
      <div className="mt-10 text-xs text-center text-slate-500">
        Data Source: Yahoo Finance (12-month) · Model: Black–Scholes
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="p-4 bg-white shadow dark:bg-slate-800 rounded-xl">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-1 text-2xl font-bold">{value}</p>
    </div>
  );
}

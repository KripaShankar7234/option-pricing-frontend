import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function GreeksChart({ data }) {
  const chartData = {
    labels: ["Delta", "Theta", "Vega"],
    datasets: [
      {
        label: "Greek Value",
        data: [data.delta, Math.abs(data.theta), data.vega],
        backgroundColor: ["#3b82f6", "#f97316", "#10b981"],
      },
    ],
  };

  return (
    <div className="p-4 bg-white shadow dark:bg-slate-800 rounded-xl">
      <h2 className="mb-2 text-lg font-semibold">Greeks Overview</h2>
      <Bar data={chartData} />
    </div>
  );
}

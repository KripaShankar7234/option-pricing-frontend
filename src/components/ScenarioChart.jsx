import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function ScenarioChart() {
  const chartData = {
    labels: ["28%", "30%", "32%", "34%"],
    datasets: [
      {
        label: "Option Value",
        data: [6.8, 7.1, 7.4, 7.7],
        borderColor: "#6366f1",
        backgroundColor: "#6366f1",
        tension: 0.4,
      },
    ],
  };

  return (
    <div className="p-4 bg-white shadow dark:bg-slate-800 rounded-xl">
      <h2 className="mb-2 text-lg font-semibold">
        Volatility Scenario
      </h2>
      <Line data={chartData} />
    </div>
  );
}

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Dashboard from "./pages/Dashboard";
import Recommendation from "./pages/Recommendation";

export default function App() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <BrowserRouter>
      {/* Navbar */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-white shadow dark:bg-slate-800">

        <h1 className="text-xl font-bold text-slate-800 dark:text-white">
          Option Pricing Analysis
        </h1>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600"
          >
            Dashboard
          </Link>

          <Link
            to="/recommendation"
            className="font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600"
          >
            Recommendation
          </Link>

          <button
            onClick={() => setDark(!dark)}
            className="px-3 py-1 text-white rounded bg-slate-800 dark:bg-slate-200 dark:text-slate-800"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/recommendation" element={<Recommendation />} />
      </Routes>
    </BrowserRouter>
  );
}

import { useEffect, useMemo, useState } from "react";
import { Briefcase, CalendarCheck, Award, XCircle } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const STAGES = ["Applied", "Interview", "Offer", "Rejected"];

export default function Dashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const fetchJobs = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await api.get("/jobs");
        const list = Array.isArray(res.data)
          ? res.data
          : res.data?.jobs || res.data?.data || [];
        if (active) setJobs(list);
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message || "Failed to load dashboard data."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchJobs();
    return () => {
      active = false;
    };
  }, []);

  const stats = useMemo(() => {
    const normalize = (s) => (s || "").toLowerCase();
    const total = jobs.length;
    const interview = jobs.filter((j) =>
      normalize(j.status).includes("interview")
    ).length;
    const offer = jobs.filter((j) => normalize(j.status).includes("offer")).length;
    const rejected = jobs.filter((j) =>
      normalize(j.status).includes("reject")
    ).length;

    const chartData = STAGES.map((stage) => ({
      stage,
      count: jobs.filter((j) => normalize(j.status) === stage.toLowerCase())
        .length,
    }));

    return { total, interview, offer, rejected, chartData };
  }, [jobs]);

  const cards = [
    {
      label: "Total Applications",
      value: stats.total,
      icon: Briefcase,
      accent: "text-blue-400 bg-blue-500/10",
    },
    {
      label: "Interviews",
      value: stats.interview,
      icon: CalendarCheck,
      accent: "text-amber-400 bg-amber-500/10",
    },
    {
      label: "Offers",
      value: stats.offer,
      icon: Award,
      accent: "text-emerald-400 bg-emerald-500/10",
    },
    {
      label: "Rejected",
      value: stats.rejected,
      icon: XCircle,
      accent: "text-rose-400 bg-rose-500/10",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-slate-400">
          Welcome{user?.name ? `, ${user.name}` : ""} — track your job hunt progress here.
        </p>
      </div>

      {error && (
        <div className="bg-red-500/15 border border-red-500/40 text-red-300 text-sm rounded-lg p-3">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(({ label, value, icon: Icon, accent }) => (
          <div
            key={label}
            className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex items-center justify-between"
          >
            <div>
              <p className="text-xs text-slate-400">{label}</p>
              <p className="text-2xl font-semibold mt-1">
                {loading ? "—" : value}
              </p>
            </div>
            <div className={`p-2.5 rounded-lg ${accent}`}>
              <Icon className="w-5 h-5" />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
        <h2 className="text-base font-medium">Applications by Stage</h2>
        <div className="h-72 w-full">
          {loading ? (
            <div className="h-full flex items-center justify-center text-sm text-slate-400">
              Loading chart...
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="stage" stroke="#94a3b8" fontSize={12} />
                <YAxis allowDecimals={false} stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#334155",
                    color: "#f8fafc",
                  }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
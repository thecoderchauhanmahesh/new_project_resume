import React, { useEffect, useState } from "react";
import { getATSScore } from "../api";
import { Loader2, CheckCircle2, XCircle, Lightbulb } from "lucide-react";
import toast from "react-hot-toast";

export default function ATSScore({ resumeText }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const result = await getATSScore(resumeText);
        setData(result);
      } catch (error) {
        toast.error("Failed to analyze ATS score.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [resumeText]);

  if (loading) {
    return (
      <div className="h-full flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
        <p className="text-slate-400">Analyzing resume format and keywords...</p>
      </div>
    );
  }

  if (!data) return null;

  // Determine color based on score
  const scoreColor = data.score >= 80 ? "text-green-500" : data.score >= 60 ? "text-yellow-500" : "text-red-500";
  const strokeColor = data.score >= 80 ? "stroke-green-500" : data.score >= 60 ? "stroke-yellow-500" : "stroke-red-500";
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (data.score / 100) * circumference;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 flex items-center shadow-lg">
        {/* Circular Gauge */}
        <div className="relative w-40 h-40 flex-shrink-0 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="80" cy="80" r="60"
              stroke="currentColor" strokeWidth="12" fill="transparent"
              className="text-slate-700"
            />
            <circle
              cx="80" cy="80" r="60"
              stroke="currentColor" strokeWidth="12" fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className={`${strokeColor} transition-all duration-1000 ease-out`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-4xl font-bold ${scoreColor}`}>{data.score}</span>
            <span className="text-xs text-slate-400 uppercase tracking-wider mt-1">/ 100</span>
          </div>
        </div>

        <div className="ml-8">
          <h2 className="text-3xl font-bold text-white mb-2">ATS Compatibility</h2>
          <p className="text-slate-300 text-lg leading-relaxed">{data.summary}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50">
          <h3 className="flex items-center text-lg font-semibold text-green-400 mb-4">
            <CheckCircle2 className="w-5 h-5 mr-2" /> Strengths
          </h3>
          <ul className="space-y-3">
            {data.strengths.map((s, i) => (
              <li key={i} className="flex items-start text-slate-300">
                <span className="text-green-500 mr-2 mt-1">•</span> {s}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50">
          <h3 className="flex items-center text-lg font-semibold text-red-400 mb-4">
            <XCircle className="w-5 h-5 mr-2" /> Weaknesses
          </h3>
          <ul className="space-y-3">
            {data.weaknesses.map((w, i) => (
              <li key={i} className="flex items-start text-slate-300">
                <span className="text-red-500 mr-2 mt-1">•</span> {w}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-blue-900/20 p-6 rounded-xl border border-blue-800/30">
        <h3 className="flex items-center text-lg font-semibold text-blue-400 mb-4">
          <Lightbulb className="w-5 h-5 mr-2" /> Actionable Tips
        </h3>
        <ul className="space-y-3">
          {data.tips.map((t, i) => (
            <li key={i} className="flex items-start text-slate-300">
              <span className="text-blue-500 mr-2 mt-1">•</span> {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

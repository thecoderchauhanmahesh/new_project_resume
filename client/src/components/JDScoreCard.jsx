import React, { useState } from "react";
import { getJDScore } from "../api";
import { Loader2, Target, AlertTriangle, Check } from "lucide-react";
import toast from "react-hot-toast";

export default function JDScoreCard({ resumeText, jobDescription, setJobDescription }) {
  const [jdInput, setJdInput] = useState(jobDescription || "");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!jdInput.trim()) {
      toast.error("Please enter a job description.");
      return;
    }
    setJobDescription(jdInput);
    
    try {
      setLoading(true);
      const result = await getJDScore(resumeText, jdInput);
      setData(result);
    } catch (error) {
      toast.error("Failed to analyze JD match.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 h-full flex flex-col">
      {!data && (
        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-lg">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
            <Target className="w-6 h-6 mr-3 text-purple-400" />
            Job Description Match
          </h2>
          <p className="text-slate-400 mb-4">
            Paste the target job description below to see how well your resume matches the requirements.
          </p>
          <textarea
            className="w-full h-64 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-200 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors resize-none"
            placeholder="Paste Job Description here..."
            value={jdInput}
            onChange={(e) => setJdInput(e.target.value)}
          />
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors flex items-center disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : "Analyze Match"}
            </button>
          </div>
        </div>
      )}

      {loading && data && (
        <div className="flex-1 flex flex-col items-center justify-center">
          <Loader2 className="w-12 h-12 text-purple-500 animate-spin mb-4" />
          <p className="text-slate-400">Comparing your resume against the JD...</p>
        </div>
      )}

      {!loading && data && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Match Results</h2>
            <button
              onClick={() => setData(null)}
              className="text-sm text-purple-400 hover:text-purple-300 underline"
            >
              Edit Job Description
            </button>
          </div>

          <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 shadow-lg flex items-center">
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-white mb-2">Overall Match Score</h3>
              <div className="w-full bg-slate-700 rounded-full h-4 mt-4 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-4 rounded-full transition-all duration-1000 ease-out relative"
                  style={{ width: `${data.matchScore}%` }}
                >
                  <span className="absolute right-2 top-0 text-[10px] font-bold text-white leading-4">
                    {data.matchScore}%
                  </span>
                </div>
              </div>
              <p className="text-slate-300 mt-4 text-lg">{data.verdict}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(data.sectionScores).map(([key, score]) => (
              <div key={key} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 text-center">
                <span className="block text-slate-400 uppercase text-sm font-semibold tracking-wider mb-2">
                  {key}
                </span>
                <span className="text-3xl font-bold text-white">{score}<span className="text-lg text-slate-500">/100</span></span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="flex items-center font-semibold text-green-400 mb-4">
                <Check className="w-5 h-5 mr-2" /> Matched Keywords
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.matchedKeywords.length > 0 ? data.matchedKeywords.map((kw, i) => (
                  <span key={i} className="px-3 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-sm">
                    {kw}
                  </span>
                )) : <span className="text-slate-500 text-sm">No matched keywords found.</span>}
              </div>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
              <h3 className="flex items-center font-semibold text-red-400 mb-4">
                <AlertTriangle className="w-5 h-5 mr-2" /> Missing Keywords
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.missingKeywords.length > 0 ? data.missingKeywords.map((kw, i) => (
                  <span key={i} className="px-3 py-1 bg-red-500/10 text-red-400 border border-red-500/20 rounded-full text-sm">
                    {kw}
                  </span>
                )) : <span className="text-slate-500 text-sm">No missing keywords!</span>}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

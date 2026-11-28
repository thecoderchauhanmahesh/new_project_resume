import React, { useState } from "react";
import { rewriteResume } from "../api";
import { Loader2, Wand2, Copy, Download } from "lucide-react";
import toast from "react-hot-toast";

export default function ResumeUpdater({ resumeText, jobDescription, setJobDescription }) {
  const [jdInput, setJdInput] = useState(jobDescription || "");
  const [updatedResume, setUpdatedResume] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRewrite = async () => {
    if (!jdInput.trim()) {
      toast.error("Please enter a job description to tailor against.");
      return;
    }
    setJobDescription(jdInput);

    try {
      setLoading(true);
      const result = await rewriteResume(resumeText, jdInput);
      setUpdatedResume(result);
      toast.success("Resume tailored successfully!");
    } catch (error) {
      toast.error("Failed to rewrite resume.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(updatedResume);
    toast.success("Copied to clipboard!");
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([updatedResume], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "Tailored_Resume.txt";
    document.body.appendChild(element); // Required for this to work in FireFox
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {!updatedResume && (
        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-lg">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
            <Wand2 className="w-6 h-6 mr-3 text-blue-400" />
            Tailor Resume to JD
          </h2>
          <p className="text-slate-400 mb-4">
            Enter the job description. Our AI will seamlessly incorporate relevant keywords, refine phrasing, and apply the STAR method without fabricating any information.
          </p>
          <textarea
            className="w-full h-48 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-none"
            placeholder="Paste Job Description here..."
            value={jdInput}
            onChange={(e) => setJdInput(e.target.value)}
          />
          <div className="mt-4 flex justify-end">
            <button
              onClick={handleRewrite}
              disabled={loading}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : "Start Rewriting"}
            </button>
          </div>
        </div>
      )}

      {loading && !updatedResume && (
        <div className="flex-1 flex flex-col items-center justify-center p-12">
          <Loader2 className="w-16 h-16 text-blue-500 animate-spin mb-6" />
          <h3 className="text-xl text-white font-medium mb-2">Crafting your perfect resume...</h3>
          <p className="text-slate-400">This might take a minute.</p>
        </div>
      )}

      {updatedResume && (
        <div className="flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white">Tailored Resume</h2>
            <div className="space-x-3">
              <button 
                onClick={() => setUpdatedResume("")}
                className="text-sm text-slate-400 hover:text-white px-3 py-2 transition-colors"
              >
                Reset
              </button>
              <button 
                onClick={handleCopy}
                className="inline-flex items-center text-sm bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Copy className="w-4 h-4 mr-2" /> Copy
              </button>
              <button 
                onClick={handleDownload}
                className="inline-flex items-center text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Download className="w-4 h-4 mr-2" /> Download .txt
              </button>
            </div>
          </div>
          
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[500px]">
            {/* Original */}
            <div className="flex flex-col">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Original</h3>
              <div className="flex-1 bg-slate-800 rounded-xl border border-slate-700 p-6 overflow-y-auto">
                <pre className="text-slate-400 text-sm whitespace-pre-wrap font-sans">{resumeText}</pre>
              </div>
            </div>

            {/* Rewritten */}
            <div className="flex flex-col">
              <h3 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-2">Enhanced</h3>
              <div className="flex-1 bg-slate-900 rounded-xl border border-blue-500/30 p-6 overflow-y-auto shadow-inner shadow-blue-900/20">
                <pre className="text-slate-200 text-sm whitespace-pre-wrap font-sans leading-relaxed">{updatedResume}</pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

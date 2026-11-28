import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Target, MessageSquare, Edit3, ArrowLeft } from "lucide-react";
import ATSScore from "../components/ATSScore";
import JDScoreCard from "../components/JDScoreCard";
import QnAChat from "../components/QnAChat";
import ResumeUpdater from "../components/ResumeUpdater";

export default function Dashboard({ resumeText, jobDescription, setJobDescription }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("ats");

  useEffect(() => {
    if (!resumeText) {
      navigate("/");
    }
  }, [resumeText, navigate]);

  if (!resumeText) return null;

  const tabs = [
    { id: "ats", label: "ATS Score", icon: FileText },
    { id: "jd", label: "JD Match", icon: Target },
    { id: "qna", label: "Chat", icon: MessageSquare },
    { id: "rewrite", label: "Rewrite", icon: Edit3 },
  ];

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col">
        <div className="p-4 border-b border-slate-700">
          <button 
            onClick={() => navigate("/")}
            className="flex items-center text-sm text-slate-400 hover:text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Upload New
          </button>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                  isActive 
                    ? "bg-blue-600 text-white" 
                    : "text-slate-400 hover:bg-slate-700 hover:text-slate-200"
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto bg-slate-900 p-8">
        <div className="max-w-4xl mx-auto h-full">
          {activeTab === "ats" && <ATSScore resumeText={resumeText} />}
          {activeTab === "jd" && (
            <JDScoreCard 
              resumeText={resumeText} 
              jobDescription={jobDescription} 
              setJobDescription={setJobDescription} 
            />
          )}
          {activeTab === "qna" && <QnAChat resumeText={resumeText} />}
          {activeTab === "rewrite" && (
            <ResumeUpdater 
              resumeText={resumeText} 
              jobDescription={jobDescription} 
              setJobDescription={setJobDescription} 
            />
          )}
        </div>
      </main>
    </div>
  );
}

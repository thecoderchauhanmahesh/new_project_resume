import React from "react";
import UploadZone from "../components/UploadZone";

export default function Home({ setResumeText }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-900">
      <div className="max-w-3xl w-full text-center space-y-8">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-blue-400 to-purple-500 mb-4">
          Unlock Your Resume's Potential
        </h1>
        <p className="text-lg text-slate-400 mb-8">
          Upload your PDF or DOCX resume to get an AI-powered ATS score, compare it against job descriptions, and chat with it instantly.
        </p>
        
        <div className="bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-700">
          <UploadZone setResumeText={setResumeText} />
        </div>
      </div>
    </div>
  );
}

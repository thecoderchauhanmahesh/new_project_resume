import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";

function App() {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");

  return (
    <Router>
      <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
        <header className="border-b border-slate-800 p-4">
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            ResumeIQ
          </h1>
        </header>
        
        <main className="flex-1 flex flex-col">
          <Routes>
            <Route 
              path="/" 
              element={<Home setResumeText={setResumeText} />} 
            />
            <Route 
              path="/dashboard" 
              element={
                <Dashboard 
                  resumeText={resumeText} 
                  jobDescription={jobDescription} 
                  setJobDescription={setJobDescription} 
                />
              } 
            />
          </Routes>
        </main>
        
        <Toaster position="top-right" />
      </div>
    </Router>
  );
}

export default App;

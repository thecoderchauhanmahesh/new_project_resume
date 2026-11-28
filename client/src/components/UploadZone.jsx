import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { uploadResume } from "../api";
import { UploadCloud, FileText, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

export default function UploadZone({ setResumeText }) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleUpload = async (file) => {
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size exceeds 5MB limit.");
      return;
    }

    if (!file.type.includes("pdf") && !file.name.endsWith(".docx")) {
      toast.error("Only PDF and DOCX files are supported.");
      return;
    }

    setIsUploading(true);
    try {
      const text = await uploadResume(file);
      setResumeText(text);
      toast.success("Resume parsed successfully!");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.error || "Failed to parse resume.");
    } finally {
      setIsUploading(false);
    }
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleUpload(file);
  };

  return (
    <div 
      className={`border-2 border-dashed rounded-xl p-10 flex flex-col items-center justify-center transition-colors ${isDragging ? 'border-blue-500 bg-slate-700' : 'border-slate-600 hover:border-blue-400 bg-slate-800/50'}`}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={onDrop}
      onClick={() => !isUploading && fileInputRef.current?.click()}
    >
      <input 
        type="file" 
        className="hidden" 
        ref={fileInputRef} 
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={(e) => handleUpload(e.target.files[0])}
      />
      
      {isUploading ? (
        <Loader2 className="w-12 h-12 text-blue-500 animate-spin mb-4" />
      ) : (
        <UploadCloud className="w-12 h-12 text-slate-400 mb-4" />
      )}
      
      <p className="text-xl font-medium text-slate-200 mb-2">
        {isUploading ? "Extracting text..." : "Click or drag to upload"}
      </p>
      <p className="text-sm text-slate-500">
        PDF or DOCX (Max 5MB)
      </p>
    </div>
  );
}

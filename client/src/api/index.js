import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5050/api",
});

export const uploadResume = async (file) => {
  const formData = new FormData();
  formData.append("resume", file);
  const response = await api.post("/analyze/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data.text;
};

export const getATSScore = async (resumeText) => {
  const response = await api.post("/analyze/ats", { resumeText });
  return response.data;
};

export const getJDScore = async (resumeText, jobDescription) => {
  const response = await api.post("/analyze/jd-score", { resumeText, jobDescription });
  return response.data;
};

export const askQuestion = async (resumeText, question, history) => {
  const response = await api.post("/qna/chat", { resumeText, question, history });
  return response.data.text;
};

export const rewriteResume = async (resumeText, jobDescription) => {
  const response = await api.post("/update", { resumeText, jobDescription });
  return response.data.updatedResume;
};

export default api;

import React, { useState, useRef, useEffect } from "react";
import { askQuestion } from "../api";
import { Send, User, Bot, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

const STARTER_QUESTIONS = [
  "What are my strongest skills?",
  "How many years of experience do I have?",
  "What roles am I best suited for?",
  "What is missing from my resume?"
];

export default function QnAChat({ resumeText }) {
  const [messages, setMessages] = useState([
    { role: "model", text: "Hi! I've analyzed your resume. What would you like to know?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text) => {
    if (!text.trim()) return;
    
    const userMsg = { role: "user", text };
    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInput("");
    setLoading(true);

    try {
      // Pass previous history for context
      const historyToPass = messages.map(m => ({ role: m.role, text: m.text }));
      const responseText = await askQuestion(resumeText, text, historyToPass);
      
      setMessages([...newHistory, { role: "model", text: responseText }]);
    } catch (error) {
      toast.error("Failed to get answer.");
      // Remove user message if failed
      setMessages(messages);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-h-[80vh] bg-slate-800 rounded-2xl border border-slate-700 shadow-lg overflow-hidden animate-in fade-in zoom-in-95 duration-300">
      <div className="p-4 border-b border-slate-700 bg-slate-800/80 backdrop-blur-sm z-10">
        <h2 className="text-xl font-bold text-white flex items-center">
          <Bot className="w-6 h-6 mr-2 text-blue-400" /> Resume Q&A
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`flex max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === "user" ? "bg-blue-600 ml-3" : "bg-purple-600 mr-3"}`}>
                {msg.role === "user" ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-white" />}
              </div>
              <div className={`p-4 rounded-2xl ${msg.role === "user" ? "bg-blue-600 text-white rounded-tr-none" : "bg-slate-700 text-slate-200 rounded-tl-none"}`}>
                <p className="whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="flex flex-row">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-600 mr-3 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="p-4 rounded-2xl bg-slate-700 rounded-tl-none flex items-center space-x-2">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75"></div>
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-slate-900 border-t border-slate-700">
        <div className="flex flex-wrap gap-2 mb-4">
          {STARTER_QUESTIONS.map((sq, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(sq)}
              disabled={loading}
              className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-full border border-slate-600 transition-colors disabled:opacity-50"
            >
              {sq}
            </button>
          ))}
        </div>
        <div className="relative">
          <input
            type="text"
            className="w-full bg-slate-800 border border-slate-600 rounded-full py-3 pl-4 pr-12 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            placeholder="Ask a question about the resume..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
            disabled={loading}
          />
          <button
            onClick={() => handleSend(input)}
            disabled={loading || !input.trim()}
            className="absolute right-2 top-2 p-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white rounded-full transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

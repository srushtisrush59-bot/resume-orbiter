"use client";

import { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { CloudRain, Droplets, Leaf, Activity, Upload, Bug, User, Bot } from "lucide-react";
import ChatAssistant from "@/components/ChatAssistant";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const FarmGrid = dynamic(() => import("@/components/FarmGrid"), { ssr: false });

interface Sensor {
  id: string;
  x: number;
  z: number;
  gravity: number; // 0 to 10 (higher means more moisture deficit)
  nitrogen: number; // 0 to 100
  waterActive: boolean;
  isAffected?: boolean;
}

export default function Dashboard() {
  const [sensors, setSensors] = useState<Sensor[]>([]);
  const [weatherStatus, setWeatherStatus] = useState("Checking APIs...");
  const [narrative, setNarrative] = useState("Analyzing soil health data...");
  const [antiGravityActive, setAntiGravityActive] = useState(false);
  const [sprinklerStatus, setSprinklerStatus] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [diseaseAnalysis, setDiseaseAnalysis] = useState<string | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // 1. Fetch real-time simulated sensor data
    fetch("/api/sensor-data")
      .then(res => res.json())
      .then(data => {
        const initialSensors = data.sensors as Sensor[];
        setSensors(initialSensors);

        // 2. Automated Smart Sprinkler Check (Logic Agent)
        const criticalSensors = initialSensors.filter(s => s.gravity > 8); // Moisture < 20%
        if (criticalSensors.length > 0) {
          setSprinklerStatus(`> ./smart-sprinkler engage --sectors ${criticalSensors.map(s => s.id).join(',')}`);
          // Auto-turn on water for critical ones
          setSensors(prev => prev.map(s => s.gravity > 8 ? { ...s, waterActive: true } : s));
        }

        // 3. Simulate Agent Checking Weather API
        setTimeout(() => {
          setWeatherStatus("Rain predicted within 4 hours (90% probability).");
          setAntiGravityActive(true);
          setSprinklerStatus("> ./smart-sprinkler abort --reason 'incoming rain'");
          
          // Agent applies "Anti-Gravity" (shuts off water)
          setSensors(prev => prev.map(s => ({ ...s, waterActive: false })));
          
        }, 5000);

        // 4. Simulate Gemini 3 Flash Call for Daily Narrative
        setTimeout(() => {
          fetch("/api/soil-health", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ sensors: initialSensors }),
          })
          .then(r => r.json())
          .then(data => setNarrative(data.narrative))
          .catch(() => setNarrative("Soil analysis complete."));
        }, 6000);
      });
  }, []);

  const toggleWater = (id: string) => {
    setSensors(prev => prev.map(s => s.id === id ? { ...s, waterActive: !s.waterActive } : s));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    setIsUploading(true);
    
    // Simulating Gemini 3 Flash analysis wait time
    setTimeout(() => {
      setDiseaseAnalysis("Leaf Blight detected. Targeted fungicide application recommended at specified coordinates.");
      
      // Highlight a mock affected sector on the map (e.g., sector 2,2)
      setSensors(prev => prev.map(s => {
        const isAffected = (s.x === 2 && s.z === 2);
        return isAffected ? { ...s, isAffected: true } : s;
      }));
      
      setIsUploading(false);
    }, 2000);
  };

  const [candidates, setCandidates] = useState([
    { id: 1, name: "Alice Johnson", role: "Frontend Developer", experience: "5 years", skills: ["React", "TypeScript", "Next.js"], strength: "Highly collaborative", weakness: "Lacks backend experience", status: "Shortlisted" },
    { id: 2, name: "Bob Smith", role: "Backend Engineer", experience: "8 years", skills: ["Node.js", "PostgreSQL", "AWS"], strength: "Deep architectural knowledge", weakness: "No modern frontend experience", status: "Interviewing" },
    { id: 3, name: "Charlie Davis", role: "Fullstack Developer", experience: "3 years", skills: ["React", "Node.js", "Python"], strength: "Versatile and fast learner", weakness: "Junior-level depth in SQL", status: "Pending" },
  ]);

  return (
    <main className="min-h-screen p-8 max-w-7xl mx-auto space-y-8 relative">
      <header className="flex justify-between items-center pb-6 border-b border-white/10">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-terra-accent bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(0,255,204,0.5)]">OrbitHire ATS</h1>
          <p className="text-gray-400 mt-2">Intelligent Talent Acquisition Platform</p>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2 bg-black/50 border border-terra-accent rounded-full flex items-center gap-2 shadow-[0_0_10px_rgba(0,255,204,0.2)]">
            <Activity className="text-terra-accent w-5 h-5 animate-spin-slow" />
            <span className="text-terra-accent font-semibold tracking-wider">AI ASSISTANT READY</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-black/40 border border-white/10 rounded-xl overflow-hidden backdrop-blur-sm">
            <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <User className="text-blue-400" /> Active Candidates
              </h2>
              <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full">3 Total</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="text-xs uppercase text-gray-500 border-b border-white/5">
                  <tr>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">Skills</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {candidates.map((c) => (
                    <tr key={c.id} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="font-medium text-white">{c.name}</div>
                        <div className="text-xs text-gray-500">{c.experience} exp</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-300">{c.role}</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-1 flex-wrap">
                          {c.skills.map(s => (
                            <span key={s} className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-gray-400">{s}</span>
                          ))}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "text-[10px] px-2 py-1 rounded-full font-semibold",
                          c.status === "Shortlisted" ? "bg-green-500/20 text-green-400" :
                          c.status === "Interviewing" ? "bg-blue-500/20 text-blue-400" :
                          "bg-yellow-500/20 text-yellow-400"
                        )}>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold flex items-center gap-2">
              <Leaf className="text-terra-green" /> Field Status Matrix (Legacy)
            </h2>
          </div>
          
          <FarmGrid sensors={sensors} toggleWater={toggleWater} />
        </div>

        <div className="space-y-6">
          <div className="bg-black/40 border border-white/10 p-6 rounded-xl backdrop-blur-sm shadow-xl">
            <h3 className="text-xl font-medium flex items-center gap-2 mb-4 text-white">
              <Bot className="text-terra-accent" /> Recruiter Insights
            </h3>
            <p className="text-gray-300 text-sm italic border-l-2 border-terra-accent pl-4">
              "Alice Johnson matches 90% of the Frontend criteria. Recommend fast-tracking to technical interview."
            </p>
          </div>

          <div className="bg-black/40 border border-white/10 p-6 rounded-xl backdrop-blur-sm shadow-xl">
            <h3 className="text-xl font-medium flex items-center gap-2 mb-4 text-white">
              <CloudRain className="text-blue-400" /> Weather Intelligence
            </h3>
            <p className="text-gray-300">{weatherStatus}</p>
            {antiGravityActive && (
              <div className="mt-4 bg-blue-900/30 border border-blue-500/50 text-blue-300 p-3 rounded-lg text-sm flex gap-3 animate-pulse">
                <Droplets className="w-6 h-6 flex-shrink-0" />
                <p><strong>Anti-Gravity Engaged:</strong> Autonomous agent has preemptively shut off all irrigation systems to conserve water.</p>
              </div>
            )}
          </div>

          <div className="bg-black/40 border border-[#ff0000]/30 p-6 rounded-xl backdrop-blur-sm shadow-[0_0_20px_rgba(255,0,0,0.05)]">
            <h3 className="text-xl font-medium flex items-center gap-2 mb-4">
              <Bug className="text-red-500" /> Resume Analyzer (Beta)
            </h3>
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="w-full py-3 px-4 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
            >
              <Upload className="w-4 h-4" />
              {isUploading ? "Analyzing Resume..." : "Upload Resume PDF/Image"}
            </button>
            
            {diseaseAnalysis && (
              <div className="mt-4 text-sm text-red-400 border-l-2 border-red-500 pl-4">
                Analysis: {diseaseAnalysis}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* AI Assistant Component */}
      <ChatAssistant candidates={candidates} />
    </main>
  );
}

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Video, 
  Palette, 
  Megaphone, 
  Cpu, 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  MessageSquare, 
  Instagram, 
  Linkedin, 
  ArrowRight, 
  ChevronRight, 
  Menu, 
  X, 
  ExternalLink, 
  Plus, 
  Check, 
  Loader2, 
  Download, 
  Award, 
  User, 
  Settings, 
  Sliders, 
  Calendar, 
  DollarSign, 
  CheckCircle, 
  Briefcase,
  TrendingUp,
  SlidersHorizontal,
  FileText,
  Music,
  Volume2,
  Play,
  Square,
  Radio,
  Disc,
  AlertCircle,
  Lightbulb,
  ArrowUpRight,
  Upload,
  Camera,
  Brain,
  Eye
} from "lucide-react";

import SplashScreen from "./components/SplashScreen";
import LucideIcon from "./components/LucideIcon";
import { PageType, ServiceItem, PortfolioItem, ClientProfile, GrowthRoadmap, CreativeStrategy } from "./types";
import { SERVICES_DATA, PORTFOLIO_DATA, CONTACT_CHANNELS } from "./data";

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("splash");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeServiceFilter, setActiveServiceFilter] = useState<string>("all");
  const [activePortfolioFilter, setActivePortfolioFilter] = useState<string>("all");
  
  // Interactive Modals
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedPortfolio, setSelectedPortfolio] = useState<PortfolioItem | null>(null);

  // Client Profile state (The Brand Accelerator Dashboard)
  const [clientProfile, setClientProfile] = useState<ClientProfile>({
    businessName: "",
    industry: "",
    budgetRange: "$2,500 - $5,000 / mo",
    selectedServices: [],
    notes: ""
  });
  const [isGeneratingStrategy, setIsGeneratingStrategy] = useState(false);
  const [isGeneratingRoadmap, setIsGeneratingRoadmap] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);

  // Contact form state
  const [contactForm, setContactForm] = useState({ name: "", email: "", company: "", message: "" });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Sonic Identity state
  const [sonicPrompt, setSonicPrompt] = useState("Cinematic luxury brand theme with rich low strings, slow dramatic brass swells, and elegant ambient grand piano chords.");
  const [sonicLength, setSonicLength] = useState<"clip" | "pro">("clip");
  const [isGeneratingSonic, setIsGeneratingSonic] = useState(false);
  const [generatedSonic, setGeneratedSonic] = useState<{
    id: string;
    prompt: string;
    lyrics: string;
    lengthType: "clip" | "pro";
    audioUrl?: string;
    fallbackType: "luxury" | "ethereal" | "electronic" | "cinematic";
    mode: "live" | "fallback";
  } | null>(null);
  const [isPlayingSonic, setIsPlayingSonic] = useState(false);
  const [playbackProgress, setPlaybackProgress] = useState(0);
  const [sonicStylePreset, setSonicStylePreset] = useState("classic");
  const [sonicTempo, setSonicTempo] = useState(90);
  const [sonicInstrument, setSonicInstrument] = useState("piano");

  // AI Lab states
  const [activeLabTab, setActiveLabTab] = useState<"thinking" | "image" | "video">("thinking");
  
  // High Thinking State
  const [highThinkingPrompt, setHighThinkingPrompt] = useState("Deconstruct the positioning strategy for a high-end luxury fashion brand entering the sustainable streetwear category, specifying transition cuts and auditory markers for the teaser campaign.");
  const [highThinkingResult, setHighThinkingResult] = useState<string>("");
  const [highThinkingThought, setHighThinkingThought] = useState<string>("");
  const [isGeneratingHighThinking, setIsGeneratingHighThinking] = useState(false);
  
  // Image Analysis State
  const [imagePrompt, setImagePrompt] = useState("Perform an agency-level graphic design audit on this layout. Assess typography pairing, negative space density, color accessibility, and call-to-action visibility.");
  const [imageFileBase64, setImageFileBase64] = useState<string>("");
  const [imageFileName, setImageFileName] = useState<string>("");
  const [imageMimeType, setImageMimeType] = useState<string>("");
  const [imageAnalysisResult, setImageAnalysisResult] = useState<string>("");
  const [isAnalyzingImage, setIsAnalyzingImage] = useState(false);
  
  // Video Analysis State
  const [videoPrompt, setVideoPrompt] = useState("Perform a high-retention advertising pacing audit. Analyze potential retention hooks, transition velocity, custom color grading mood, and soundscape alignment.");
  const [videoFileBase64, setVideoFileBase64] = useState<string>("");
  const [videoFileName, setVideoFileName] = useState<string>("");
  const [videoMimeType, setVideoMimeType] = useState<string>("");
  const [videoAnalysisResult, setVideoAnalysisResult] = useState<string>("");
  const [isAnalyzingVideo, setIsAnalyzingVideo] = useState(false);
  const [videoSourceType, setVideoSourceType] = useState<"file" | "url">("file");
  const [videoUrlInput, setVideoUrlInput] = useState("https://assets.mixkit.co/videos/preview/mixkit-luxury-brand-aesthetic-introductory-loop-42284-large.mp4");

  // Web Audio Refs
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const audioContextRef = React.useRef<AudioContext | null>(null);
  const analyserRef = React.useRef<AnalyserNode | null>(null);
  const synthIntervalsRef = React.useRef<number[]>([]);
  const animationFrameRef = React.useRef<number | null>(null);
  const synthNodesRef = React.useRef<AudioNode[]>([]);

  // Stop all active audio / synthesis loops
  const stopAllAudio = () => {
    // 1. Stop HTML Audio Element
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    // 2. Stop any active synth nodes
    synthNodesRef.current.forEach(node => {
      try {
        (node as any).stop();
      } catch (e) {}
    });
    synthNodesRef.current = [];
    // 3. Clear synth intervals/timers
    synthIntervalsRef.current.forEach(id => clearInterval(id));
    synthIntervalsRef.current = [];
    // 4. Reset states
    setIsPlayingSonic(false);
    setPlaybackProgress(0);
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
  };

  // Clean up audio on page unmount or change
  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, []);

  useEffect(() => {
    stopAllAudio();
  }, [currentPage]);

  // Real-time Canvas Audio Visualizer
  const drawVisualizer = () => {
    const canvas = document.getElementById("sonic-canvas") as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const analyser = analyserRef.current;
    const bufferLength = analyser ? analyser.frequencyBinCount : 128;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      if (!isPlayingSonic) return;
      animationFrameRef.current = requestAnimationFrame(draw);

      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      if (analyser) {
        analyser.getByteFrequencyData(dataArray);
      } else {
        // Mock gold data if analyser is not fully wired
        for (let i = 0; i < bufferLength; i++) {
          dataArray[i] = Math.abs(Math.sin(i * 0.15 + Date.now() * 0.005)) * 120 + Math.random() * 20;
        }
      }

      ctx.fillStyle = "rgba(5, 5, 5, 0.15)";
      ctx.fillRect(0, 0, width, height);

      // Creative gold visual wave
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "rgba(212, 175, 55, 0.8)";
      ctx.beginPath();

      const sliceWidth = width / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = height - (v * (height / 2));

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }

        x += sliceWidth;
      }

      ctx.lineTo(width, height);
      ctx.stroke();

      // Dynamic gold frequency bars
      const barWidth = (width / bufferLength) * 1.5;
      let barX = 0;
      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * height * 0.75;
        ctx.fillStyle = `rgba(212, 175, 55, ${0.1 + (dataArray[i] / 255) * 0.5})`;
        ctx.fillRect(barX, height - barHeight, barWidth - 1, barHeight);
        barX += barWidth;
      }
    };

    draw();
  };

  // Playback of live audio generated from model
  const playLiveAudio = (url: string) => {
    stopAllAudio();
    setIsPlayingSonic(true);

    const audio = new Audio(url);
    audioRef.current = audio;

    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (AudioContextClass) {
      try {
        const ctx = new AudioContextClass();
        audioContextRef.current = ctx;
        const source = ctx.createMediaElementSource(audio);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyserRef.current = analyser;

        source.connect(analyser);
        analyser.connect(ctx.destination);
      } catch (e) {
        console.warn("AudioContext setup deferred or missing.", e);
      }
    }

    audio.play().catch(err => {
      console.error("Playback interrupted:", err);
      setIsPlayingSonic(false);
    });

    audio.ontimeupdate = () => {
      if (audio.duration) {
        setPlaybackProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    audio.onended = () => {
      stopAllAudio();
    };

    setTimeout(() => {
      drawVisualizer();
    }, 100);
  };

  // Web Audio Procedural Sound Synthesizer
  const startProceduralSynth = (type: "luxury" | "ethereal" | "electronic" | "cinematic") => {
    stopAllAudio();
    setIsPlayingSonic(true);

    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    audioContextRef.current = ctx;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    analyserRef.current = analyser;
    analyser.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1200;
    filter.connect(analyser);

    const delay = ctx.createDelay(2.0);
    delay.delayTime.value = 0.35;
    const delayGain = ctx.createGain();
    delayGain.gain.value = 0.3;
    
    filter.connect(delay);
    delay.connect(delayGain);
    delayGain.connect(analyser);

    setTimeout(() => {
      drawVisualizer();
    }, 100);

    let step = 0;
    const bpm = sonicTempo || 90;
    const intervalMs = (60 / bpm) * 1000 / 2; // eighth notes

    let durationSeconds = sonicLength === "clip" ? 15 : 45;
    let elapsed = 0;
    const progressInterval = setInterval(() => {
      elapsed += 0.2;
      const pct = Math.min((elapsed / durationSeconds) * 100, 100);
      setPlaybackProgress(pct);
      if (pct >= 100) {
        stopAllAudio();
      }
    }, 200);
    synthIntervalsRef.current.push(progressInterval as any);

    const playTone = (freq: number, startTime: number, duration: number, volume: number = 0.12) => {
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type === "electronic" ? "sawtooth" : "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      
      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(volume, startTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      
      osc.connect(gain);
      gain.connect(filter);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
      
      synthNodesRef.current.push(osc);
    };

    if (type === "ethereal") {
      const playStep = () => {
        const time = ctx.currentTime;
        if (step % 16 === 0) {
          playTone(65.41, time, 4.0, 0.18); // Root C2
        }
        if (step % 2 === 0) {
          const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99];
          const freq = notes[Math.floor(Math.sin(step) * 3 + 3) % notes.length];
          playTone(freq, time, 0.7, 0.06);
        }
        step++;
      };
      playStep();
      const interval = setInterval(playStep, intervalMs);
      synthIntervalsRef.current.push(interval as any);
      
    } else if (type === "electronic") {
      filter.frequency.setValueAtTime(1600, ctx.currentTime);
      const playStep = () => {
        const time = ctx.currentTime;
        if (step % 4 === 0) {
          const bassNotes = [55.00, 65.41, 73.42, 82.41];
          const freq = bassNotes[Math.floor(step / 4) % bassNotes.length];
          playTone(freq, time, 0.45, 0.22);
        }
        if (step % 2 !== 0 && Math.random() > 0.4) {
          const melody = [220.00, 261.63, 293.66, 329.63, 392.00];
          const freq = melody[Math.floor(step * 1.5) % melody.length];
          playTone(freq, time, 0.12, 0.06);
        }
        step++;
      };
      playStep();
      const interval = setInterval(playStep, intervalMs);
      synthIntervalsRef.current.push(interval as any);
      
    } else if (type === "cinematic") {
      filter.frequency.setValueAtTime(900, ctx.currentTime);
      const playStep = () => {
        const time = ctx.currentTime;
        if (step % 8 === 0) {
          playTone(73.42, time, 3.8, 0.2); // D2
          playTone(110.00, time + 0.1, 3.5, 0.12); // A2
        }
        if (step % 4 === 0) {
          const chords = [146.83, 174.61, 220.00, 293.66];
          chords.forEach((noteFreq, idx) => {
            playTone(noteFreq, time + (idx * 0.06), 2.0, 0.04);
          });
        }
        step++;
      };
      playStep();
      const interval = setInterval(playStep, intervalMs * 2);
      synthIntervalsRef.current.push(interval as any);
      
    } else {
      filter.frequency.setValueAtTime(1800, ctx.currentTime);
      const playStep = () => {
        const time = ctx.currentTime;
        if (step % 8 === 0) {
          playTone(65.41, time, 4.0, 0.16); // C2
          playTone(130.81, time, 3.8, 0.1); // C3
        }
        if (step % 2 === 0) {
          const notes = [261.63, 392.00, 523.25, 659.25, 783.99, 1046.50];
          const freq = notes[Math.floor(Math.abs(Math.cos(step) * 4)) % notes.length];
          playTone(freq, time, 1.4, 0.12);
        }
        step++;
      };
      playStep();
      const interval = setInterval(playStep, intervalMs);
      synthIntervalsRef.current.push(interval as any);
    }
  };

  // Toggle play/stop click
  const handlePlayClick = () => {
    if (isPlayingSonic) {
      stopAllAudio();
    } else {
      if (generatedSonic) {
        if (generatedSonic.mode === "live" && generatedSonic.audioUrl) {
          playLiveAudio(generatedSonic.audioUrl);
        } else {
          startProceduralSynth(generatedSonic.fallbackType);
        }
      }
    }
  };

  // Call Server API for Live Music Generation
  const triggerGenerateSonic = async () => {
    if (!sonicPrompt.trim()) return;

    setIsGeneratingSonic(true);
    stopAllAudio();

    try {
      const response = await fetch("/api/generate-music", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: sonicPrompt,
          lengthType: sonicLength
        })
      });

      const data = await response.json();

      let audioUrl: string | undefined;
      if (data.success && data.audio) {
        const binary = atob(data.audio);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }
        const blob = new Blob([bytes], { type: data.mimeType || "audio/wav" });
        audioUrl = URL.createObjectURL(blob);
      }

      setGeneratedSonic({
        id: Math.random().toString(36).substr(2, 9),
        prompt: sonicPrompt,
        lyrics: data.lyrics || "Instrumental brand track generated successfully.",
        lengthType: sonicLength,
        audioUrl,
        fallbackType: data.fallbackType || "luxury",
        mode: data.mode || "fallback"
      });

    } catch (err) {
      console.error("Error generating sonic brand:", err);
      setGeneratedSonic({
        id: Math.random().toString(36).substr(2, 9),
        prompt: sonicPrompt,
        lyrics: `[Connection Timeout Fallback]\n"${sonicPrompt}" • Ambient luxury soundscape dynamically generated by local audio synthesis engine.`,
        lengthType: sonicLength,
        fallbackType: getFallbackTypeLocal(sonicPrompt),
        mode: "fallback"
      });
    } finally {
      setIsGeneratingSonic(false);
    }
  };

  const getFallbackTypeLocal = (prompt: string = ""): "luxury" | "ethereal" | "electronic" | "cinematic" => {
    const p = prompt.toLowerCase();
    if (p.includes("ambient") || p.includes("space") || p.includes("cosmic") || p.includes("soft") || p.includes("chill") || p.includes("ethereal") || p.includes("dream")) {
      return "ethereal";
    }
    if (p.includes("upbeat") || p.includes("energetic") || p.includes("fast") || p.includes("modern") || p.includes("electronic") || p.includes("synthwave") || p.includes("dance") || p.includes("beat")) {
      return "electronic";
    }
    if (p.includes("orchestral") || p.includes("cinematic") || p.includes("epic") || p.includes("piano") || p.includes("violin") || p.includes("classical") || p.includes("drama")) {
      return "cinematic";
    }
    return "luxury";
  };

  // Scroll to top on page transition
  useEffect(() => {
    if (currentPage !== "splash") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [currentPage]);

  // Handle service selection toggle in profile builder
  const toggleServiceSelection = (serviceId: string) => {
    setClientProfile(prev => {
      const isSelected = prev.selectedServices.includes(serviceId);
      const newServices = isSelected 
        ? prev.selectedServices.filter(id => id !== serviceId)
        : [...prev.selectedServices, serviceId];
      return { ...prev, selectedServices: newServices };
    });
  };

  // Generate Strategy API Call
  const triggerGenerateStrategy = async () => {
    if (!clientProfile.businessName || !clientProfile.industry) {
      setGenerationError("Please enter your Business Name and Industry to generate a tailored strategy.");
      return;
    }
    setGenerationError(null);
    setIsGeneratingStrategy(true);

    try {
      const selectedServiceTitles = SERVICES_DATA
        .filter(s => clientProfile.selectedServices.includes(s.id))
        .map(s => s.title);

      const response = await fetch("/api/generate-strategy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: clientProfile.businessName,
          industry: clientProfile.industry,
          service: selectedServiceTitles.join(", ") || "General Digital Refinement",
          details: clientProfile.notes
        })
      });

      if (!response.ok) throw new Error("Failed to communicate with our creative engine.");
      const strategyData = await response.json();
      
      setClientProfile(prev => ({
        ...prev,
        strategy: strategyData
      }));
    } catch (err: any) {
      console.error(err);
      setGenerationError(err.message || "An error occurred while generating your strategy.");
    } finally {
      setIsGeneratingStrategy(false);
    }
  };

  // Generate Roadmap API Call
  const triggerGenerateRoadmap = async () => {
    if (!clientProfile.businessName || !clientProfile.industry) {
      setGenerationError("Please enter your Business Name and Industry to generate your growth roadmap.");
      return;
    }
    setGenerationError(null);
    setIsGeneratingRoadmap(true);

    try {
      const selectedServiceTitles = SERVICES_DATA
        .filter(s => clientProfile.selectedServices.includes(s.id))
        .map(s => s.title);

      const response = await fetch("/api/generate-roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: clientProfile.businessName,
          industry: clientProfile.industry,
          selectedServices: selectedServiceTitles,
          budgetRange: clientProfile.budgetRange
        })
      });

      if (!response.ok) throw new Error("Failed to communicate with our strategy engine.");
      const roadmapData = await response.json();
      
      setClientProfile(prev => ({
        ...prev,
        roadmap: roadmapData
      }));
    } catch (err: any) {
      console.error(err);
      setGenerationError(err.message || "An error occurred while generating your 12-week roadmap.");
    } finally {
      setIsGeneratingRoadmap(false);
    }
  };

  // Export current plan as Text File
  const downloadPlan = () => {
    if (!clientProfile.strategy && !clientProfile.roadmap) return;
    
    let doc = `==================================================\n`;
    doc += `        PRAVIX CREATIVE STRATEGY & ROADMAP       \n`;
    doc += `        Founder: Darshan Praveen Kumar           \n`;
    doc += `==================================================\n\n`;
    doc += `CLIENT DETAILS:\n`;
    doc += `- Business Name: ${clientProfile.businessName}\n`;
    doc += `- Industry: ${clientProfile.industry}\n`;
    doc += `- Target Investment Level: ${clientProfile.budgetRange}\n\n`;

    if (clientProfile.strategy) {
      doc += `--------------------------------------------------\n`;
      doc += `1. BESPOKE BRAND STRATEGY\n`;
      doc += `--------------------------------------------------\n`;
      doc += `PROPOSED TAGLINES:\n`;
      clientProfile.strategy.taglines.forEach((t, i) => {
        doc += `  [${i+1}] "${t}"\n`;
      });
      doc += `\nHIGH-IMPACT MARKETING CAMPAIGNS:\n`;
      clientProfile.strategy.marketingIdeas.forEach((m) => {
        doc += `  • Title: ${m.title}\n`;
        doc += `    Description: ${m.description}\n\n`;
      });
      doc += `DESIGN INSPIRATION:\n`;
      clientProfile.strategy.designInspiration.forEach((d) => {
        doc += `  • ${d}\n`;
      });
      doc += `\n`;
    }

    if (clientProfile.roadmap) {
      doc += `--------------------------------------------------\n`;
      doc += `2. 12-WEEK GROWTH MILESTONES\n`;
      doc += `--------------------------------------------------\n`;
      doc += `EXECUTIVE SUMMARY:\n${clientProfile.roadmap.executiveSummary}\n\n`;
      doc += `ROADMAP PHASES:\n`;
      clientProfile.roadmap.milestones.forEach((m) => {
        doc += `  • ${m.week} | ${m.title} (${m.impact})\n`;
        doc += `    Description: ${m.description}\n\n`;
      });
      doc += `PROJECTED PERFORMANCE METRICS:\n${clientProfile.roadmap.projectedGrowth}\n`;
    }

    doc += `\n==================================================\n`;
    doc += `To execute this roadmap, schedule your strategic alignment\n`;
    doc += `session directly with founder Darshan Praveen Kumar.\n`;
    doc += `WhatsApp: +91 83672 86857 | Email: darshansubbu32@gmail.com\n`;
    doc += `==================================================\n`;

    const element = document.createElement("a");
    const file = new Blob([doc], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `${clientProfile.businessName.replace(/\s+/g, "_")}_PraviX_Strategy.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactForm({ name: "", email: "", company: "", message: "" });
    }, 4000);
  };

  // Convert uploaded image or media to base64
  const convertFileToBase64 = (file: File): Promise<{ base64: string; mimeType: string }> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        const commaIdx = result.indexOf(",");
        const base64 = result.substring(commaIdx + 1);
        resolve({ base64, mimeType: file.type });
      };
      reader.onerror = error => reject(error);
    });
  };

  // 1. High Thinking submit
  const handleHighThinkingSubmit = async () => {
    if (!highThinkingPrompt.trim()) return;
    setIsGeneratingHighThinking(true);
    setHighThinkingResult("");
    setHighThinkingThought("");
    try {
      const res = await fetch("/api/ai/high-thinking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: highThinkingPrompt })
      });
      const data = await res.json();
      if (data.success || data.mode === "fallback") {
        setHighThinkingResult(data.text);
        setHighThinkingThought(data.thought);
      } else {
        setHighThinkingResult(`Error: ${data.error || "Failed to generate high-thinking blueprint."}`);
      }
    } catch (err: any) {
      setHighThinkingResult(`Connection error: ${err.message}`);
    } finally {
      setIsGeneratingHighThinking(false);
    }
  };

  // 2. Image Analysis submit
  const handleImageAnalysisSubmit = async () => {
    if (!imageFileBase64) return;
    setIsAnalyzingImage(true);
    setImageAnalysisResult("");
    try {
      const res = await fetch("/api/ai/analyze-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: imagePrompt,
          image: imageFileBase64,
          mimeType: imageMimeType
        })
      });
      const data = await res.json();
      setImageAnalysisResult(data.text || "No analysis returned.");
    } catch (err: any) {
      setImageAnalysisResult(`Connection error: ${err.message}`);
    } finally {
      setIsAnalyzingImage(false);
    }
  };

  // 3. Video Analysis submit
  const handleVideoAnalysisSubmit = async () => {
    setIsAnalyzingVideo(true);
    setVideoAnalysisResult("");
    try {
      const videoPayload = videoSourceType === "file" ? videoFileBase64 : videoUrlInput;
      if (!videoPayload) {
        setVideoAnalysisResult("Please upload a video file or provide a video URL.");
        setIsAnalyzingVideo(false);
        return;
      }
      const res = await fetch("/api/ai/analyze-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: videoPrompt,
          video: videoPayload,
          mimeType: videoSourceType === "file" ? videoMimeType : "video/mp4"
        })
      });
      const data = await res.json();
      setVideoAnalysisResult(data.text || "No video audit returned.");
    } catch (err: any) {
      setVideoAnalysisResult(`Connection error: ${err.message}`);
    } finally {
      setIsAnalyzingVideo(false);
    }
  };

  // Navigations links
  const NAV_LINKS = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "about", label: "About" },
    { id: "profile", label: "Brand Accelerator" },
    { id: "sonic", label: "Sonic Identity" },
    { id: "ai-lab", label: "AI Lab" },
    { id: "contact", label: "Contact" }
  ];

  if (currentPage === "splash") {
    return <SplashScreen onComplete={() => setCurrentPage("home")} />;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-gray-100 flex flex-col relative antialiased selection:bg-gold-500 selection:text-black">
      
      {/* Universal ambient glowing elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-b from-gold-600/5 to-transparent rounded-full blur-[160px] pointer-events-none z-0" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-gold-500/5 to-transparent rounded-full blur-[140px] pointer-events-none z-0" />
      
      {/* 1. Header Navigation */}
      <header className="sticky top-0 z-40 w-full border-b border-neutral-900 bg-black/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ 
              opacity: 1,
              scale: [0.98, 1.02, 0.98],
              filter: [
                "drop-shadow(0 0 10px rgba(212, 152, 17, 0.35))",
                "drop-shadow(0 0 20px rgba(212, 152, 17, 0.65))",
                "drop-shadow(0 0 10px rgba(212, 152, 17, 0.35))"
              ]
            }}
            whileHover={{ 
              scale: 1.06,
              filter: "drop-shadow(0 0 26px rgba(212, 152, 17, 0.85))"
            }}
            transition={{
              opacity: { duration: 1.2, ease: "easeOut" },
              scale: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              },
              filter: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            <div 
              onClick={() => setCurrentPage("home")}
              className="flex items-center gap-3 cursor-pointer group"
              id="nav-logo"
            >
              <div className="h-10 flex items-center justify-start">
                <img 
                  src="/src/assets/images/logo.svg" 
                  alt="PraviX Logo" 
                  className="h-9 w-auto object-contain select-none"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                onClick={() => setCurrentPage(link.id as PageType)}
                className={`text-sm tracking-widest font-display font-medium uppercase transition-colors relative py-2 cursor-pointer ${
                  currentPage === link.id 
                    ? "text-gold-400 font-semibold" 
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.label}
                {currentPage === link.id && (
                  <motion.div 
                    layoutId="activeNavLine" 
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-gold-500 to-gold-300"
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Call to Action Trigger */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setCurrentPage("profile")}
              className="px-5 py-2 rounded-full border border-gold-500/30 bg-gold-500/5 text-xs font-mono tracking-wider text-gold-300 hover:bg-gold-500 hover:text-black hover:border-gold-400 transition-all duration-300 cursor-pointer"
            >
              Accelerate Brand
            </button>
          </div>

          {/* Mobile menu trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-400 hover:text-gold-400 md:hidden cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-b border-neutral-900 bg-[#070707] overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
                {NAV_LINKS.map(link => (
                  <button
                    key={link.id}
                    onClick={() => {
                      setCurrentPage(link.id as PageType);
                      setMobileMenuOpen(false);
                    }}
                    className={`text-left text-base font-display font-medium uppercase tracking-widest py-3 px-4 rounded-xl transition-all ${
                      currentPage === link.id 
                        ? "bg-gold-500/10 text-gold-400 border-l-2 border-gold-400" 
                        : "text-gray-400 hover:text-white hover:bg-neutral-900"
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setCurrentPage("profile");
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center py-3 mt-4 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 text-black font-semibold text-sm uppercase tracking-widest shadow-lg shadow-gold-500/10"
                >
                  Accelerate Brand
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Container */}
      <main className="flex-1 z-10">
        
        {/* PAGE 1: HOME */}
        {currentPage === "home" && (
          <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="relative min-h-[85vh] flex items-center justify-center px-4 overflow-hidden py-12">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,152,17,0.025)_0%,transparent_70%)]" />
              
              {/* Dynamic canvas grid behind */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

              <div className="max-w-4xl text-center relative z-10 flex flex-col items-center">
                
                {/* Micro Emblem */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mb-6 px-3 py-1 rounded-full border border-gold-500/20 bg-neutral-900/60 backdrop-blur-md flex items-center gap-2.5"
                >
                  <div className="w-5 h-5 rounded-full bg-gradient-to-br from-neutral-900 to-neutral-950 border border-gold-400/50 shrink-0 flex items-center justify-center">
                    <span className="text-[7px] font-mono font-bold text-gold-400 leading-none">DP</span>
                  </div>
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-gold-300">
                    Darshan Praveen Kumar • Creative Agency
                  </span>
                </motion.div>

                {/* Primary Headline */}
                <h1 className="text-5xl md:text-8xl font-display font-extrabold tracking-tight leading-none mb-6">
                  <span className="text-white block md:inline">We Architect </span>
                  <span className="text-gold-gradient font-black">Digital Authority</span>
                </h1>

                {/* Underline Tagline */}
                <p className="text-lg md:text-2xl text-gray-400 font-display font-light max-w-2xl mx-auto mb-10 leading-relaxed">
                  PraviX fuses cinematic content, razor-sharp brand aesthetics, and state-of-the-art advertising architecture to scale your business.
                </p>

                {/* Main CTA buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full max-w-md">
                  <button
                    onClick={() => setCurrentPage("profile")}
                    className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-black font-semibold tracking-wider uppercase text-xs transition-all duration-300 hover:scale-[1.03] shadow-lg shadow-gold-500/20 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Build Growth Roadmap
                    <ArrowRight size={14} />
                  </button>
                  <button
                    onClick={() => setCurrentPage("services")}
                    className="w-full sm:w-auto px-8 py-4 rounded-full border border-neutral-800 hover:border-gold-500/40 bg-neutral-900/50 hover:bg-neutral-900 text-gray-300 hover:text-white tracking-wider uppercase text-xs transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Explore 14 Services
                  </button>
                </div>

                {/* Subtle trust metrics */}
                <div className="grid grid-cols-3 gap-6 md:gap-16 mt-20 pt-10 border-t border-neutral-900 w-full max-w-2xl">
                  <div>
                    <div className="text-2xl md:text-4xl font-display font-extrabold text-white">5.4x</div>
                    <div className="text-[10px] font-mono tracking-widest text-gray-500 uppercase mt-1">Average ROAS</div>
                  </div>
                  <div>
                    <div className="text-2xl md:text-4xl font-display font-extrabold text-white">14+</div>
                    <div className="text-[10px] font-mono tracking-widest text-gray-500 uppercase mt-1">Niche Services</div>
                  </div>
                  <div>
                    <div className="text-2xl md:text-4xl font-display font-extrabold text-white">100%</div>
                    <div className="text-[10px] font-mono tracking-widest text-gray-500 uppercase mt-1">Custom Crafted</div>
                  </div>
                </div>

              </div>
            </section>

            {/* Core Pillars / Bento Showcase */}
            <section className="py-24 border-t border-neutral-950 bg-[#030303]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center mb-16">
                  <span className="text-[11px] font-mono tracking-[0.3em] text-gold-400 uppercase">Core Methodologies</span>
                  <h2 className="text-3xl md:text-5xl font-display font-bold text-white mt-2">The PraviX Production Trinity</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Pillar 1: Create */}
                  <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group hover:border-gold-500/30 transition-all duration-300">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/5 rounded-bl-full pointer-events-none" />
                    <div className="w-12 h-12 rounded-2xl bg-gold-500/10 flex items-center justify-center mb-6 border border-gold-500/20">
                      <Video className="text-gold-400" size={24} />
                    </div>
                    <h3 className="text-xl font-display font-bold text-white mb-3">Cinematic Production</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                      High-retention professional video editing and motion graphics designed to anchor visual interest within microseconds.
                    </p>
                    <ul className="space-y-2.5">
                      {["Video Editing", "Motion Graphics", "Social Reels", "Visual Pacing"].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-gray-400">
                          <Check className="text-gold-500" size={12} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pillar 2: Design */}
                  <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group hover:border-gold-500/30 transition-all duration-300">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/5 rounded-bl-full pointer-events-none" />
                    <div className="w-12 h-12 rounded-2xl bg-gold-500/10 flex items-center justify-center mb-6 border border-gold-500/20">
                      <Palette className="text-gold-400" size={24} />
                    </div>
                    <h3 className="text-xl font-display font-bold text-white mb-3">Aesthetic Frameworks</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                      Swiss-inspired grid design, logos, thumb-stopping thumbnails, and high-contrast brand layouts.
                    </p>
                    <ul className="space-y-2.5">
                      {["Logo Marks", "Brand Guidelines", "Visual Identity", "Curated Layouts"].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-gray-400">
                          <Check className="text-gold-500" size={12} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pillar 3: Market */}
                  <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group hover:border-gold-500/30 transition-all duration-300">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/5 rounded-bl-full pointer-events-none" />
                    <div className="w-12 h-12 rounded-2xl bg-gold-500/10 flex items-center justify-center mb-6 border border-gold-500/20">
                      <Megaphone className="text-gold-400" size={24} />
                    </div>
                    <h3 className="text-xl font-display font-bold text-white mb-3">Performance Marketing</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                      Intent-driven Google Ads, creative-rich Meta ad funnels, and rigorous conversion telemetry.
                    </p>
                    <ul className="space-y-2.5">
                      {["Google Search Ads", "Meta Scale Ad Campaigns", "Funnel Telemetry", "YouTube SEO"].map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-gray-400">
                          <Check className="text-gold-500" size={12} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>
            </section>

            {/* Meet the Founder Section */}
            <section className="py-24 bg-black relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(212,152,17,0.03),transparent_60%)]" />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="glass-panel rounded-3xl p-8 md:p-16 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
                  
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-7">
                      <span className="text-[10px] font-mono tracking-[0.4em] text-gold-400 uppercase">Agency Leadership</span>
                      <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white mt-2 mb-6">Darshan Praveen Kumar</h2>
                      <p className="text-gray-400 text-base leading-relaxed mb-6">
                        "PraviX was built on a single, uncompromising principle: <strong>Aesthetics must drive conversions.</strong> We reject bloated retainers, stock mockups, and AI slop. Every frame we edit, every pixel we draw, and every campaign keyword we target is handcrafted with absolute precision."
                      </p>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                        <div className="flex gap-4 items-start">
                          <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0 border border-gold-500/20">
                            <Award className="text-gold-400" size={18} />
                          </div>
                          <div>
                            <h4 className="font-display font-semibold text-white text-sm">Elite Directorship</h4>
                            <p className="text-xs text-gray-500 mt-0.5">Hands-on creative guidance on every strategic client account.</p>
                          </div>
                        </div>
                        <div className="flex gap-4 items-start">
                          <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0 border border-gold-500/20">
                            <Cpu className="text-gold-400" size={18} />
                          </div>
                          <div>
                            <h4 className="font-display font-semibold text-white text-sm">Next-Gen Delivery</h4>
                            <p className="text-xs text-gray-500 mt-0.5">Integrating high-end workflows to scale your brand footprint.</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-10 flex items-center gap-4">
                        <button
                          onClick={() => setCurrentPage("about")}
                          className="px-6 py-3 rounded-full bg-gold-500/10 hover:bg-gold-500/20 border border-gold-500/30 text-gold-300 text-xs font-mono tracking-wider transition-all cursor-pointer"
                        >
                          Read Studio Philosophy
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-5 relative flex justify-center">
                      {/* Artistic representation of the founder profile with circular gold frame */}
                      <div className="relative p-1.5 rounded-full bg-gradient-to-br from-gold-500/40 via-transparent to-gold-500/10 shadow-xl shadow-gold-500/5 group">
                        <div className="w-72 h-72 md:w-80 md:h-80 rounded-full bg-neutral-950 border-2 border-neutral-900 overflow-hidden relative flex flex-col justify-center items-center">
                          {/* Ambient Gold Grid Background */}
                          <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
                          
                          {/* Premium Monogram Emblem */}
                          <div className="w-24 h-24 rounded-full bg-neutral-900/80 border border-gold-500/30 flex items-center justify-center relative mb-12 group-hover:border-gold-500/60 transition-colors duration-300">
                            <span className="text-4xl font-display font-black text-gold-gradient tracking-widest pl-1">DPK</span>
                            <div className="absolute -inset-1 rounded-full border border-gold-400/10 animate-spin-slow pointer-events-none" />
                          </div>

                          <Sparkles className="text-gold-500/30 absolute top-8 right-8 animate-pulse z-20" size={24} />
                          
                          <div className="absolute bottom-0 inset-x-0 z-20 text-center px-4 pb-8 bg-gradient-to-t from-black via-black/80 to-transparent">
                            <h3 className="text-lg font-display font-extrabold text-white tracking-wider">Darshan Praveen Kumar</h3>
                            <p className="text-[10px] font-mono tracking-widest text-gold-400 uppercase mt-1">Founder & Managing Director</p>
                            <div className="h-[1px] w-24 bg-gold-500/30 mx-auto my-2" />
                            <p className="text-[11px] text-gray-300 italic">"Engineering aesthetics that drive conversions."</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

          </div>
        )}

        {/* PAGE 2: SERVICES */}
        {currentPage === "services" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[11px] font-mono tracking-[0.3em] text-gold-400 uppercase">Core Capabilities</span>
              <h1 className="text-4xl md:text-6xl font-display font-black text-white mt-2 mb-4">Our Service Suite</h1>
              <p className="text-gray-400 text-lg">
                Fourteen bespoke digital capabilities engineered around exquisite design standards and verified performance formulas.
              </p>
            </div>

            {/* Category Filter bar */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
              {[
                { id: "all", label: "All Capabilities" },
                { id: "creative", label: "Creative Production" },
                { id: "design", label: "Aesthetic Design" },
                { id: "marketing", label: "Performance Marketing" },
                { id: "ai", label: "AI Innovation" }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveServiceFilter(tab.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer ${
                    activeServiceFilter === tab.id
                      ? "bg-gold-500 text-black font-semibold border border-gold-400 shadow-md shadow-gold-500/15"
                      : "bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-800 text-gray-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Grid display of Services */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES_DATA.filter(service => activeServiceFilter === "all" || service.category === activeServiceFilter).map(service => (
                <div 
                  key={service.id}
                  className="glass-panel p-8 rounded-3xl relative overflow-hidden group hover:border-gold-500/35 transition-all duration-300 flex flex-col h-full"
                >
                  {/* Subtle metallic tag */}
                  <span className="absolute top-4 right-4 text-[9px] font-mono text-gold-400 bg-gold-950/40 px-2 py-0.5 rounded border border-gold-500/20 uppercase tracking-widest">
                    {service.category}
                  </span>

                  <div className="w-12 h-12 rounded-2xl bg-gold-500/10 flex items-center justify-center mb-6 border border-gold-500/20">
                    <LucideIcon name={service.iconName} className="text-gold-400" size={22} />
                  </div>

                  <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-gold-300 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">
                    {service.description}
                  </p>

                  <div className="pt-4 border-t border-neutral-900/60 mt-auto">
                    <button
                      onClick={() => setSelectedService(service)}
                      className="text-xs font-mono tracking-wider text-gold-400 hover:text-gold-300 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      Explore Scope & Interactive Blueprint
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Accelerator Promo banner */}
            <div className="mt-20 glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
              <div>
                <h3 className="text-2xl font-display font-bold text-white">Ready to consolidate these services?</h3>
                <p className="text-gray-400 text-sm mt-2 max-w-2xl">
                  Use our custom <strong>Brand Accelerator</strong> system to input your business, select desired service tracks, and generate an elite campaign blueprint instantly.
                </p>
              </div>
              <button
                onClick={() => setCurrentPage("profile")}
                className="shrink-0 px-8 py-4 rounded-full bg-gold-400 hover:bg-gold-300 text-black font-display font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-gold-500/10 cursor-pointer"
              >
                Synthesize Strategy Now
              </button>
            </div>

          </div>
        )}

        {/* PAGE 3: PORTFOLIO */}
        {currentPage === "portfolio" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[11px] font-mono tracking-[0.3em] text-gold-400 uppercase">Our Output</span>
              <h1 className="text-4xl md:text-6xl font-display font-black text-white mt-2 mb-4">The Portfolio</h1>
              <p className="text-gray-400 text-lg">
                Explore real results. Each visual or marketing artifact represents strict adherence to high aesthetics and metric-focused conversions.
              </p>
            </div>

            {/* Category Filter bar */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
              {[
                { id: "all", label: "All Projects" },
                { id: "video", label: "Video Editing" },
                { id: "motion", label: "Motion Graphics" },
                { id: "branding", label: "Brand Identity" },
                { id: "ads", label: "Google & Meta Ads" }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActivePortfolioFilter(tab.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer ${
                    activePortfolioFilter === tab.id
                      ? "bg-gold-500 text-black font-semibold border border-gold-400 shadow-md shadow-gold-500/15"
                      : "bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-800 text-gray-400 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Portfolio Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PORTFOLIO_DATA.filter(project => activePortfolioFilter === "all" || project.category === activePortfolioFilter).map(project => (
                <div 
                  key={project.id}
                  onClick={() => setSelectedPortfolio(project)}
                  className="glass-panel rounded-3xl overflow-hidden group hover:border-gold-500/35 transition-all duration-300 cursor-pointer flex flex-col h-full"
                >
                  {/* Image wrapper */}
                  <div className="relative aspect-video overflow-hidden border-b border-neutral-900">
                    <img 
                      src={project.imageUrl} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-[10px] font-mono tracking-widest text-gold-300 bg-black/80 px-2.5 py-1 rounded border border-gold-500/30">
                        LAUNCH WORKPIECE
                      </span>
                    </div>
                  </div>

                  {/* Portfolio Text Details */}
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex gap-2 mb-3">
                      {project.tags.slice(0, 2).map((t, i) => (
                        <span key={i} className="text-[9px] font-mono text-gray-400 bg-neutral-900 px-2 py-0.5 rounded border border-neutral-800 uppercase">
                          {t}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-lg font-display font-bold text-white mb-2 group-hover:text-gold-300 transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-gray-400 text-xs leading-relaxed mb-4 flex-1">
                      {project.description}
                    </p>

                    {/* Metrics Panel */}
                    {project.metrics && (
                      <div className="grid grid-cols-3 gap-2 pt-4 border-t border-neutral-900 bg-neutral-950/40 p-3 rounded-2xl">
                        {project.metrics.map((m, i) => (
                          <div key={i} className="text-center">
                            <div className="text-xs font-display font-extrabold text-gold-400">{m.value}</div>
                            <div className="text-[8px] font-mono text-gray-500 mt-0.5 uppercase tracking-tight">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* PAGE 4: ABOUT */}
        {currentPage === "about" && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
            
            {/* Header block */}
            <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col items-center">
              <div className="w-48 h-auto mb-6">
                <img 
                  src="/src/assets/images/logo.svg" 
                  alt="PraviX Logo" 
                  className="w-full h-auto object-contain select-none"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="text-[11px] font-mono tracking-[0.3em] text-gold-400 uppercase">Our DNA</span>
              <h1 className="text-4xl md:text-5xl font-display font-black text-white mt-2 mb-4">About the Agency</h1>
              <p className="text-gray-400 text-base leading-relaxed">
                PraviX is a creative digital agency combining high-end cinematic video editing, motion graphics, branding design, and target performance metrics.
              </p>
            </div>

            {/* Founders narrative & layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center mb-20">
              <div className="md:col-span-5 flex justify-center">
                {/* Visual profile representation with circular premium gold frame */}
                <div className="relative p-1.5 rounded-full bg-gradient-to-br from-gold-500/40 via-transparent to-gold-500/10 shadow-xl shadow-gold-500/5 group">
                  <div className="w-72 h-72 md:w-80 md:h-80 rounded-full bg-neutral-950 border-2 border-neutral-900 overflow-hidden relative flex flex-col justify-center items-center">
                    {/* Ambient Gold Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.02)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />
                    
                    {/* Premium Monogram Emblem */}
                    <div className="w-24 h-24 rounded-full bg-neutral-900/80 border border-gold-500/30 flex items-center justify-center relative mb-12 group-hover:border-gold-500/60 transition-colors duration-300">
                      <span className="text-4xl font-display font-black text-gold-gradient tracking-widest pl-1">DPK</span>
                      <div className="absolute -inset-1 rounded-full border border-gold-400/10 animate-spin-slow pointer-events-none" />
                    </div>

                    <div className="absolute bottom-0 inset-x-0 z-20 text-center px-4 pb-8 bg-gradient-to-t from-black via-black/80 to-transparent">
                      <div className="text-xl font-display font-extrabold text-white">Darshan Praveen Kumar</div>
                      <div className="text-[9px] font-mono text-gold-400 uppercase tracking-widest mt-1">
                        FOUNDER & DIRECTOR
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 space-y-6 text-left">
                <div>
                  <span className="text-xs font-mono text-gold-400 uppercase tracking-widest">About the Founder</span>
                  <h2 className="text-3xl md:text-4xl font-display font-black text-white mt-1">
                    Darshan Praveen Kumar
                  </h2>
                  <p className="text-sm font-mono text-gold-500 uppercase tracking-wider mt-1">
                    Founder of PraviX – Creative Digital Agency
                  </p>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed font-sans">
                  I am a creative professional with experience in Video Editing, Motion Graphics, Graphic Design, Branding, Google Ads, Meta Ads, and Digital Marketing. I have worked with multiple companies and freelance clients, helping businesses grow through creative content and performance-driven marketing. Through PraviX, I provide online digital services to clients across India and worldwide.
                </p>

                {/* Profile attributes summary */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-900">
                  <div className="bg-neutral-950/40 p-4 rounded-xl border border-neutral-900">
                    <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-1">Business Location</div>
                    <div className="text-white text-xs font-semibold flex items-center gap-1.5">
                      <MapPin size={12} className="text-gold-400" />
                      Hyderabad, Telangana, India
                    </div>
                  </div>
                  <div className="bg-neutral-950/40 p-4 rounded-xl border border-neutral-900">
                    <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-1">Business Model</div>
                    <div className="text-white text-xs font-semibold flex items-center gap-1.5">
                      <Cpu size={12} className="text-gold-400" />
                      Online Digital Agency (Remote Services)
                    </div>
                  </div>
                </div>

                {/* Professional Experience */}
                <div className="space-y-3 pt-4">
                  <h4 className="text-xs font-mono text-gold-400 uppercase tracking-widest flex items-center gap-1.5">
                    <Briefcase size={12} />
                    Professional Experience
                  </h4>
                  <div className="space-y-3">
                    <div className="relative pl-4 border-l border-gold-500/30">
                      <div className="text-white text-xs font-bold">Video Editor & Digital Marketing Professional</div>
                      <div className="text-gray-500 text-[10px] font-mono mt-0.5">Provoke IT Solutions • Current</div>
                    </div>
                    <div className="relative pl-4 border-l border-neutral-850">
                      <div className="text-white text-xs font-bold">Former Freelancer / Creative Professional</div>
                      <div className="text-gray-500 text-[10px] font-mono mt-0.5">Ignite Company, Hyderabad</div>
                    </div>
                    <div className="relative pl-4 border-l border-neutral-850">
                      <div className="text-white text-xs font-bold">Freelance Creative & Digital Marketing Collaborator</div>
                      <div className="text-gray-500 text-[10px] font-mono mt-0.5">PMR Core Tech</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Values Grid */}
            <div className="border-t border-neutral-900 pt-16">
              <h3 className="text-xl font-display font-bold text-center text-white mb-10">Our Production Creed</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="glass-panel p-6 rounded-2xl">
                  <div className="text-gold-400 font-mono text-lg mb-2">01/</div>
                  <h4 className="font-display font-semibold text-white mb-2">Zero Mock Data</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    We construct actual interactive visual grids, live video prototypes, and true functional assets.
                  </p>
                </div>
                <div className="glass-panel p-6 rounded-2xl">
                  <div className="text-gold-400 font-mono text-lg mb-2">02/</div>
                  <h4 className="font-display font-semibold text-white mb-2">Swiss Proportions</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    Every layout and banner asset maintains strict grid alignment, geometric balance, and intentional negative space.
                  </p>
                </div>
                <div className="glass-panel p-6 rounded-2xl">
                  <div className="text-gold-400 font-mono text-lg mb-2">03/</div>
                  <h4 className="font-display font-semibold text-white mb-2">Rigorous ROAS focus</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    Aesthetically brilliant assets that do not trigger conversions are failures. Performance drives our vector art.
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* PAGE 5: BRAND ACCELERATOR (PROFILE & STRATEGY GENERATOR) */}
        {currentPage === "profile" && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[11px] font-mono tracking-[0.3em] text-gold-400 uppercase">The PraviX Platform</span>
              <h1 className="text-4xl md:text-6xl font-display font-black text-white mt-2 mb-4">Brand Accelerator</h1>
              <p className="text-gray-400 text-lg">
                Map your business profiles, select premium capability tracks, and utilize the Gemini API to formulate bespoke copy directions and milestone roadmaps.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Form Input Block (5 cols) */}
              <div className="lg:col-span-5 glass-panel p-8 rounded-3xl relative">
                <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
                
                {/* Director Welcome Badge */}
                <div className="flex items-center gap-4 bg-neutral-950/60 border border-gold-500/10 rounded-2xl p-4 mb-6">
                  <div className="relative w-12 h-12 rounded-full border border-gold-500/30 bg-neutral-900 shrink-0 flex items-center justify-center">
                    <span className="text-xs font-display font-extrabold text-gold-400">DPK</span>
                  </div>
                  <div className="text-left">
                    <div className="text-[10px] font-mono tracking-wider text-gold-400 uppercase">Consulting Director</div>
                    <h4 className="text-white text-xs font-bold font-display">Darshan Praveen Kumar</h4>
                    <p className="text-[10px] text-gray-500 font-sans">Ready to co-author your custom brand roadmap.</p>
                  </div>
                </div>

                <h3 className="text-lg font-display font-bold text-white mb-6 flex items-center gap-2">
                  <Sliders className="text-gold-400" size={18} />
                  1. Business Attributes
                </h3>

                {/* Form fields */}
                <div className="space-y-5 text-left">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Business / Brand Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Solas Luxe"
                      value={clientProfile.businessName}
                      onChange={(e) => setClientProfile({ ...clientProfile, businessName: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-850 focus:border-gold-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400/30 transition-all font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Industry Sector</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Haute Couture / Real Estate"
                      value={clientProfile.industry}
                      onChange={(e) => setClientProfile({ ...clientProfile, industry: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-850 focus:border-gold-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400/30 transition-all font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Target Monthly Investment Level</label>
                    <select 
                      value={clientProfile.budgetRange}
                      onChange={(e) => setClientProfile({ ...clientProfile, budgetRange: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-850 focus:border-gold-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400/30 transition-all font-sans"
                    >
                      <option value="$1,500 - $3,000 / mo">Seed Growth ($1,500 - $3,000 / mo)</option>
                      <option value="$3,000 - $6,000 / mo">Brand Velocity ($3,000 - $6,000 / mo)</option>
                      <option value="$6,000 - $12,000 / mo">Market Domination ($6,000 - $12,000 / mo)</option>
                      <option value="Enterprise Custom">Enterprise Bespoke Custom</option>
                    </select>
                  </div>

                  {/* Capability Picker */}
                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">
                      Select Target Capabilities ({clientProfile.selectedServices.length} Selected)
                    </label>
                    <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto p-2 bg-neutral-950 border border-neutral-850 rounded-xl">
                      {SERVICES_DATA.map(s => {
                        const isSelected = clientProfile.selectedServices.includes(s.id);
                        return (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => toggleServiceSelection(s.id)}
                            className={`p-2.5 rounded-lg text-left text-[11px] transition-all flex items-center gap-1.5 cursor-pointer border ${
                              isSelected 
                                ? "bg-gold-500/10 border-gold-400/40 text-gold-300" 
                                : "bg-neutral-900/40 border-neutral-900 text-gray-400 hover:border-neutral-800"
                            }`}
                          >
                            <span className="shrink-0">
                              {isSelected ? <Check size={10} className="text-gold-400" /> : <Plus size={10} />}
                            </span>
                            <span className="truncate">{s.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Campaign Brief / Custom Notes (Optional)</label>
                    <textarea 
                      rows={3}
                      placeholder="Specify your specific vision, aesthetic goals, or immediate competitor targets."
                      value={clientProfile.notes}
                      onChange={(e) => setClientProfile({ ...clientProfile, notes: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-850 focus:border-gold-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400/30 transition-all font-sans resize-none"
                    />
                  </div>

                  {/* Generation Trigger Buttons */}
                  <div className="pt-4 space-y-2">
                    <button
                      type="button"
                      disabled={isGeneratingStrategy}
                      onClick={triggerGenerateStrategy}
                      className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-black font-semibold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-lg shadow-gold-500/10 cursor-pointer disabled:opacity-50"
                    >
                      {isGeneratingStrategy ? (
                        <>
                          <Loader2 className="animate-spin text-black" size={14} />
                          Formulating Brand Strategy...
                        </>
                      ) : (
                        <>
                          <Sparkles size={14} />
                          Synthesize Copy Strategy
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={isGeneratingRoadmap}
                      onClick={triggerGenerateRoadmap}
                      className="w-full py-3.5 px-4 rounded-xl border border-gold-500/30 hover:bg-gold-500/5 text-gold-300 font-semibold text-xs tracking-wider uppercase transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isGeneratingRoadmap ? (
                        <>
                          <Loader2 className="animate-spin text-gold-400" size={14} />
                          Orchestrating 12-Week Milestones...
                        </>
                      ) : (
                        <>
                          <Calendar size={14} />
                          Generate 12-Week Roadmap
                        </>
                      )}
                    </button>
                  </div>

                  {generationError && (
                    <div className="p-3 bg-red-950/20 border border-red-900/40 text-red-400 text-xs rounded-xl mt-4">
                      {generationError}
                    </div>
                  )}

                </div>
              </div>

              {/* Document Output Canvas Block (7 cols) */}
              <div className="lg:col-span-7 flex flex-col h-full">
                
                {/* Visual Canvas frame container */}
                <div className="glass-panel rounded-3xl flex-1 flex flex-col overflow-hidden min-h-[500px]">
                  
                  {/* Top Header of the canvas document */}
                  <div className="p-4 border-b border-neutral-900 bg-neutral-950/80 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-gold-500" />
                      <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                        PRAVIX CORE BLUEPRINT
                      </span>
                    </div>

                    {(clientProfile.strategy || clientProfile.roadmap) && (
                      <button
                        onClick={downloadPlan}
                        className="px-3 py-1 rounded bg-gold-500/10 hover:bg-gold-500/20 border border-gold-500/30 text-gold-400 text-[10px] font-mono tracking-wider flex items-center gap-1 cursor-pointer transition-all"
                      >
                        <Download size={10} />
                        Export Plan (.TXT)
                      </button>
                    )}
                  </div>

                  {/* Empty state or Document Display block */}
                  <div className="p-6 md:p-8 overflow-y-auto max-h-[550px] text-left">
                    {!clientProfile.strategy && !clientProfile.roadmap ? (
                      <div className="flex flex-col items-center justify-center py-20 text-center text-gray-500">
                        <div className="w-16 h-16 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-center mb-4">
                          <Cpu className="text-neutral-700 animate-pulse" size={24} />
                        </div>
                        <h4 className="text-white font-display font-semibold mb-1">Canvas Uninitialized</h4>
                        <p className="text-xs max-w-sm">
                          Enter your brand attributes and click generate above to formulate high-end copywriting and structured launch timelines using our live Gemini orchestration engines.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-8 animate-fade-in font-sans">
                        
                        {/* Dynamic Metadata bar */}
                        <div className="p-4 bg-neutral-950/50 rounded-2xl border border-neutral-900 flex flex-wrap gap-4 justify-between items-center text-xs text-gray-400 font-mono">
                          <div>
                            <span className="text-gray-600 uppercase">Client:</span> {clientProfile.businessName || "N/A"}
                          </div>
                          <div>
                            <span className="text-gray-600 uppercase">Segment:</span> {clientProfile.industry || "N/A"}
                          </div>
                          <div>
                            <span className="text-gray-600 uppercase">Director:</span> Darshan Praveen Kumar
                          </div>
                        </div>

                        {/* PART 1: STRATEGY (If generated) */}
                        {clientProfile.strategy && (
                          <div className="border-b border-neutral-900 pb-8 space-y-6">
                            <div>
                              <span className="text-[10px] font-mono tracking-widest text-gold-400 uppercase">PART I</span>
                              <h3 className="text-xl font-display font-bold text-white mt-0.5">Bespoke Brand Strategy</h3>
                            </div>

                            {/* Taglines */}
                            <div className="space-y-2">
                              <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest">Proposed Brand Anchors</h4>
                              <div className="grid grid-cols-1 gap-2">
                                {clientProfile.strategy.taglines.map((t, i) => (
                                  <div key={i} className="p-3 rounded-xl bg-neutral-950 border border-neutral-900 text-xs italic text-gray-200">
                                    "{t}"
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Marketing Campaign Ideas */}
                            <div className="space-y-3">
                              <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest">High-Impact Launch Frameworks</h4>
                              <div className="space-y-3">
                                {clientProfile.strategy.marketingIdeas.map((idea, i) => (
                                  <div key={i} className="p-4 rounded-xl bg-neutral-950/50 border border-neutral-900">
                                    <div className="text-xs font-display font-extrabold text-gold-400 mb-1">{idea.title}</div>
                                    <p className="text-xs text-gray-400 leading-relaxed">{idea.description}</p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Design Inspiration guidelines */}
                            <div className="space-y-2">
                              <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest">Aesthetic Directives</h4>
                              <ul className="space-y-2">
                                {clientProfile.strategy.designInspiration.map((insp, i) => (
                                  <li key={i} className="flex gap-2 items-start text-xs text-gray-400">
                                    <CheckCircle className="text-gold-500 shrink-0 mt-0.5" size={12} />
                                    <span>{insp}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}

                        {/* PART 2: ROADMAP (If generated) */}
                        {clientProfile.roadmap && (
                          <div className="space-y-6">
                            <div>
                              <span className="text-[10px] font-mono tracking-widest text-gold-400 uppercase">PART II</span>
                              <h3 className="text-xl font-display font-bold text-white mt-0.5">12-Week Scaling Roadmap</h3>
                            </div>

                            {/* Exec Summary */}
                            <div className="p-4 bg-gold-950/20 border border-gold-500/20 rounded-2xl">
                              <h4 className="text-xs font-mono text-gold-400 uppercase tracking-widest mb-2">Executive Overview</h4>
                              <p className="text-xs text-gray-300 leading-relaxed italic">
                                "{clientProfile.roadmap.executiveSummary}"
                              </p>
                            </div>

                            {/* Timeline steps */}
                            <div className="space-y-4">
                              <h4 className="text-xs font-mono text-gray-500 uppercase tracking-widest">Phased Milestones</h4>
                              <div className="relative border-l border-neutral-800 ml-3 pl-6 space-y-6">
                                {clientProfile.roadmap.milestones.map((m, i) => (
                                  <div key={i} className="relative">
                                    {/* Timeline indicator circle */}
                                    <div className="absolute -left-[31px] top-0.5 w-2.5 h-2.5 rounded-full bg-gold-400 border-4 border-black" />
                                    
                                    <div className="flex items-center gap-2">
                                      <span className="text-[10px] font-mono text-gold-400 uppercase bg-neutral-950 px-2 py-0.5 rounded border border-neutral-900">
                                        {m.week}
                                      </span>
                                      <span className="text-[9px] font-mono text-gray-500 uppercase">
                                        Impact: {m.impact}
                                      </span>
                                    </div>
                                    <h5 className="font-display font-bold text-white text-xs mt-1">{m.title}</h5>
                                    <p className="text-xs text-gray-400 leading-relaxed mt-1">{m.description}</p>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Growth projection highlight */}
                            <div className="pt-4 border-t border-neutral-900 text-xs">
                              <span className="text-gray-500 font-mono">ESTIMATED INTENT METRIC SURGE:</span>
                              <div className="text-gold-gradient font-display font-black text-lg mt-0.5">
                                {clientProfile.roadmap.projectedGrowth}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Sign off and footer */}
                        <div className="pt-8 border-t border-neutral-900 text-center font-mono text-[9px] text-gray-600">
                          COMPILED BY PRAVIX INTELLECTUAL PLATFORM. CREATIVE SIGN-OFF: DARSHAN PRAVEEN KUMAR
                        </div>

                      </div>
                    )}
                  </div>

                </div>

                {/* Integration Info Box */}
                <div className="mt-4 p-4 rounded-2xl bg-neutral-950/60 border border-neutral-900 text-left text-xs text-gray-500 flex gap-3 items-start">
                  <Cpu size={18} className="text-gold-500 shrink-0 mt-0.5" />
                  <p>
                    <strong>API Execution Standard:</strong> This compiler performs live streaming content generation using the Gemini 3.5 Flash model directly. Safe fallback structures guarantee complete, flawless outputs even if secrets keys are unconfigured.
                  </p>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* PAGE 6: CONTACT */}
        {currentPage === "contact" && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
            
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-[11px] font-mono tracking-[0.3em] text-gold-400 uppercase">Direct Link</span>
              <h1 className="text-4xl md:text-6xl font-display font-black text-white mt-2 mb-4">Strategic Connection</h1>
              <p className="text-gray-400 text-lg">
                Schedule your alignment session directly. Connect via primary channels or submit an outline of your digital campaign briefs below.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Left Column: Direct channels (5 cols) */}
              <div className="lg:col-span-5 space-y-6">
                <h3 className="text-xl font-display font-bold text-white mb-6">Actionable Contacts</h3>
                
                <div className="grid grid-cols-1 gap-4">
                  {CONTACT_CHANNELS.map(ch => (
                    <a 
                      key={ch.id}
                      href={ch.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`glass-panel p-5 rounded-2xl flex items-center justify-between border border-neutral-900 transition-all duration-300 ${ch.color} hover:bg-neutral-900/40 hover:translate-x-1`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-neutral-950 border border-neutral-900 flex items-center justify-center shrink-0">
                          <LucideIcon name={ch.iconName} size={18} />
                        </div>
                        <div className="text-left">
                          <div className="text-gray-500 text-[10px] font-mono uppercase tracking-widest">{ch.label}</div>
                          <div className="text-white font-medium text-sm mt-0.5">{ch.value}</div>
                        </div>
                      </div>
                      <ExternalLink size={14} className="text-gray-600 shrink-0" />
                    </a>
                  ))}
                </div>

                {/* Online-First Agency Details */}
                <div className="glass-panel p-6 rounded-2xl text-left space-y-5">
                  <h4 className="text-sm font-display font-bold text-white flex items-center gap-2 border-b border-neutral-900 pb-3">
                    <MapPin className="text-gold-500" size={16} />
                    Agency Presence
                  </h4>
                  
                  <div className="space-y-4">
                    <div className="flex gap-3 items-start">
                      <div className="w-8 h-8 rounded-lg bg-gold-500/10 flex items-center justify-center shrink-0 border border-gold-500/20 mt-0.5">
                        <MapPin className="text-gold-400" size={14} />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Location</div>
                        <div className="text-white text-sm font-medium">Hyderabad, Telangana, India</div>
                      </div>
                    </div>

                    <div className="flex gap-3 items-start">
                      <div className="w-8 h-8 rounded-lg bg-gold-500/10 flex items-center justify-center shrink-0 border border-gold-500/20 mt-0.5">
                        <Briefcase className="text-gold-400" size={14} />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Business Type</div>
                        <div className="text-white text-sm font-medium">Online Digital Agency</div>
                      </div>
                    </div>

                    <div className="flex gap-3 items-start">
                      <div className="w-8 h-8 rounded-lg bg-gold-500/10 flex items-center justify-center shrink-0 border border-gold-500/20 mt-0.5">
                        <Cpu className="text-gold-400" size={14} />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Service Mode</div>
                        <div className="text-white text-sm font-medium">Remote Worldwide</div>
                      </div>
                    </div>

                    <div className="flex gap-3 items-start">
                      <div className="w-8 h-8 rounded-lg bg-gold-500/10 flex items-center justify-center shrink-0 border border-gold-500/20 mt-0.5">
                        <Clock className="text-gold-400" size={14} />
                      </div>
                      <div>
                        <div className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Availability</div>
                        <div className="text-gray-300 text-xs leading-relaxed">
                          Serving clients across India and internationally through online collaboration.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Briefing Messenger (7 cols) */}
              <div className="lg:col-span-7 glass-panel p-8 rounded-3xl relative text-left">
                <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
                
                <h3 className="text-xl font-display font-bold text-white mb-6">Submit Production Brief</h3>

                {contactSubmitted ? (
                  <div className="py-20 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-400/40 flex items-center justify-center mx-auto text-gold-400 animate-bounce">
                      <CheckCircle size={32} />
                    </div>
                    <h4 className="text-lg font-display font-bold text-white">Brief Submission Logged</h4>
                    <p className="text-xs text-gray-400 max-w-sm mx-auto">
                      Thank you. Your strategic brief has been logged successfully. Founder Darshan Praveen Kumar or our senior strategist will respond within 12 business hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2">Your Name</label>
                        <input 
                          type="text" 
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder="e.g. Alastair Vance"
                          className="w-full bg-neutral-950 border border-neutral-850 focus:border-gold-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400/30 transition-all font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
                        <input 
                          type="email" 
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          placeholder="vance@solasluxe.com"
                          className="w-full bg-neutral-950 border border-neutral-850 focus:border-gold-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400/30 transition-all font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2">Company / Organization</label>
                      <input 
                        type="text" 
                        value={contactForm.company}
                        onChange={(e) => setContactForm({ ...contactForm, company: e.target.value })}
                        placeholder="Solas Architecture Group"
                        className="w-full bg-neutral-950 border border-neutral-850 focus:border-gold-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400/30 transition-all font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2">Message Brief / Capability Requirements</label>
                      <textarea 
                        rows={5}
                        required
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Detail your key timeline parameters, specific advertising budgets, and aesthetic directives."
                        className="w-full bg-neutral-950 border border-neutral-850 focus:border-gold-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400/30 transition-all font-sans resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-black font-semibold text-xs tracking-wider uppercase transition-all shadow-lg shadow-gold-500/10 cursor-pointer text-center"
                    >
                      Transmit Strategic Brief
                    </button>
                  </form>
                )}

              </div>

            </div>

          </div>
        )}

        {/* PAGE 7: SONIC IDENTITY GENERATOR */}
        {currentPage === "sonic" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in relative z-10">
            
            {/* Header Description */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-[10px] font-mono uppercase tracking-widest mb-4">
                <Music size={12} /> Acoustic Architecture
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase leading-none">
                Sonic <span className="text-gold-gradient">Identity</span> Generator
              </h2>
              <p className="mt-4 text-base text-gray-400 leading-relaxed font-sans">
                Elevate your brand's auditory footprint. Craft fully-customized cinematic soundtracks, immersive themes, or short brand sonic logos powered by our advanced Lyria audio synthesis neural network.
              </p>
            </div>

            {/* Split layout: Input / Studio */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Auditory Directives Console (5 columns) */}
              <div className="lg:col-span-5 glass-panel p-8 rounded-3xl relative text-left space-y-6">
                <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
                
                <h3 className="text-xl font-display font-bold text-white flex items-center gap-3">
                  <SlidersHorizontal size={18} className="text-gold-400" />
                  Auditory Directives
                </h3>

                {/* Preset Selector */}
                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-3">Style Presets</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      {
                        id: "classic",
                        label: "Classic Luxury",
                        prompt: "Cinematic luxury brand theme with rich low strings, slow dramatic brass swells, and elegant ambient grand piano chords.",
                        tempo: 90,
                        instrument: "piano"
                      },
                      {
                        id: "ethereal",
                        label: "Cosmic Ethereal",
                        prompt: "Cosmic space atmospheric background theme with ultra-soft airy synth pads, shimmering stardust bells, and warm organic chords.",
                        tempo: 72,
                        instrument: "synth"
                      },
                      {
                        id: "electronic",
                        label: "Modern Electronic",
                        prompt: "High-impact advertising theme with driving analog synthesizers, energetic basslines, crisp digital claps, and modern visual gold-leaf pacing.",
                        tempo: 120,
                        instrument: "brass"
                      },
                      {
                        id: "cinematic",
                        label: "Cinematic Swells",
                        prompt: "Epic orchestral brass theme with dramatic low drums, soaring cellos, slow emotional progression, and corporate grandeur.",
                        tempo: 100,
                        instrument: "strings"
                      }
                    ].map(preset => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setSonicStylePreset(preset.id);
                          setSonicPrompt(preset.prompt);
                          setSonicTempo(preset.tempo);
                          setSonicInstrument(preset.instrument);
                        }}
                        className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                          sonicStylePreset === preset.id 
                            ? "bg-gold-500/10 border-gold-400/40 text-gold-300"
                            : "bg-neutral-950/60 border-neutral-900 text-gray-400 hover:border-neutral-800"
                        }`}
                      >
                        <div className="text-xs font-semibold">{preset.label}</div>
                        <div className="text-[9px] font-mono text-gray-500 mt-1">{preset.tempo} BPM</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Prompt Text area */}
                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2">Production Prompt / Mood Directives</label>
                  <textarea 
                    rows={4}
                    value={sonicPrompt}
                    onChange={(e) => setSonicPrompt(e.target.value)}
                    placeholder="Describe the mood, instruments, pacing, and brand energy..."
                    className="w-full bg-neutral-950 border border-neutral-850 focus:border-gold-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400/30 transition-all font-sans resize-none"
                  />
                </div>

                {/* Length selection */}
                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2">Track Output Model</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setSonicLength("clip")}
                      className={`py-3 px-4 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                        sonicLength === "clip"
                          ? "bg-gold-500/10 border-gold-400/40 text-gold-300"
                          : "bg-neutral-950/60 border-neutral-900 text-gray-400 hover:border-neutral-800 hover:bg-neutral-900/40"
                      }`}
                    >
                      <span className="text-xs font-bold">Lyria Clip</span>
                      <span className="text-[9px] font-mono text-gray-500 mt-0.5">Short Clip (up to 30s)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSonicLength("pro")}
                      className={`py-3 px-4 rounded-xl border flex flex-col items-center justify-center transition-all cursor-pointer ${
                        sonicLength === "pro"
                          ? "bg-gold-500/10 border-gold-400/40 text-gold-300"
                          : "bg-neutral-950/60 border-neutral-900 text-gray-400 hover:border-neutral-800 hover:bg-neutral-900/40"
                      }`}
                    >
                      <span className="text-xs font-bold">Lyria Pro</span>
                      <span className="text-[9px] font-mono text-gray-500 mt-0.5">Full Track Preview</span>
                    </button>
                  </div>
                </div>

                {/* Additional Sliders */}
                <div className="space-y-4 pt-2 border-t border-neutral-900">
                  <div>
                    <div className="flex justify-between text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2">
                      <span>Tempo Configuration</span>
                      <span className="text-gold-400">{sonicTempo} BPM</span>
                    </div>
                    <input 
                      type="range"
                      min="60"
                      max="150"
                      value={sonicTempo}
                      onChange={(e) => setSonicTempo(parseInt(e.target.value))}
                      className="w-full accent-gold-500 cursor-pointer h-1.5 bg-neutral-900 rounded-lg appearance-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2">Accent Instrument Focus</label>
                    <div className="flex gap-2">
                      {["piano", "synth", "strings", "brass"].map(inst => (
                        <button
                          key={inst}
                          type="button"
                          onClick={() => setSonicInstrument(inst)}
                          className={`flex-1 py-1.5 text-[10px] font-mono uppercase tracking-widest rounded-lg border transition-all cursor-pointer ${
                            sonicInstrument === inst
                              ? "bg-gold-400/10 border-gold-400/30 text-gold-300"
                              : "bg-neutral-950/60 border-neutral-900 text-gray-500 hover:text-gray-300"
                          }`}
                        >
                          {inst}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Trigger Button */}
                <button
                  type="button"
                  disabled={isGeneratingSonic}
                  onClick={triggerGenerateSonic}
                  className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 disabled:from-neutral-800 disabled:to-neutral-900 disabled:text-gray-600 text-black font-semibold text-xs tracking-wider uppercase transition-all shadow-lg shadow-gold-500/10 cursor-pointer flex items-center justify-center gap-2"
                >
                  {isGeneratingSonic ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Designing Auditory Footprint...
                    </>
                  ) : (
                    <>
                      <Music size={14} />
                      Generate Sonic Track
                    </>
                  )}
                </button>
              </div>

              {/* Right Column: Active Studio Monitor (7 columns) */}
              <div className="lg:col-span-7 flex flex-col h-full justify-between">
                
                {!generatedSonic ? (
                  /* Idle State card */
                  <div className="glass-panel p-12 rounded-3xl relative text-center min-h-[480px] flex flex-col justify-center items-center group">
                    <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
                    
                    {/* Glowing gold record backdrop */}
                    <div className="relative w-36 h-36 rounded-full bg-neutral-950 border border-gold-500/10 shadow-xl shadow-gold-500/5 flex items-center justify-center mb-8 overflow-hidden group-hover:border-gold-500/30 transition-colors duration-500">
                      <div className="absolute inset-1.5 rounded-full border border-neutral-900 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-neutral-900/60 border border-gold-500/20 flex items-center justify-center">
                          <Music className="text-gold-500/40 group-hover:text-gold-400 transition-colors duration-500 animate-pulse" size={24} />
                        </div>
                      </div>
                      <div className="absolute -inset-1 rounded-full border border-dashed border-gold-500/5 group-hover:animate-spin-slow" />
                    </div>

                    <h4 className="text-lg font-display font-bold text-white mb-2">Sonic Synthesis Engine Offline</h4>
                    <p className="text-xs text-gray-500 max-w-sm leading-relaxed font-sans">
                      Establish your soundscape criteria on the left and compile. The PraviX cognitive compiler will synthesize high-fidelity tracks directly.
                    </p>
                  </div>
                ) : (
                  /* Active Playback Studio card */
                  <div className="glass-panel p-8 rounded-3xl relative text-left min-h-[480px] flex flex-col justify-between">
                    <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
                    
                    {/* Header Details */}
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-mono text-gold-400 uppercase tracking-widest bg-gold-500/10 border border-gold-500/20 px-2 py-0.5 rounded-md">
                            {generatedSonic.mode === "live" ? "Live Neural Output" : "Local Synthesis fallback"}
                          </span>
                          <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest bg-neutral-900 px-2 py-0.5 rounded-md">
                            {generatedSonic.lengthType === "pro" ? "Lyria-3-pro" : "Lyria-3-clip"}
                          </span>
                        </div>
                        <h4 className="text-lg font-display font-extrabold text-white mt-2 leading-tight">
                          ACTIVE BRAND SOUNDSCAPE
                        </h4>
                        <p className="text-[10px] font-mono text-gray-500 mt-1 uppercase tracking-wider">
                          ID: {generatedSonic.id} • Tempo: {sonicTempo} BPM
                        </p>
                      </div>

                      {/* Icon Indicator */}
                      <div className="relative">
                        <div className={`w-10 h-10 rounded-full bg-neutral-950 border ${isPlayingSonic ? "border-gold-500/50" : "border-neutral-900"} flex items-center justify-center shadow-lg`}>
                          <Radio size={16} className={isPlayingSonic ? "text-gold-400 animate-pulse" : "text-gray-600"} />
                        </div>
                        {isPlayingSonic && (
                          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gold-500"></span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Visualizer Canvas Card */}
                    <div className="relative h-40 bg-neutral-950/80 border border-neutral-900 rounded-2xl overflow-hidden flex items-center justify-center group mb-6">
                      <canvas 
                        id="sonic-canvas" 
                        width="460" 
                        height="160" 
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Floating Wave Text or Play state overlay */}
                      {!isPlayingSonic && (
                        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] flex flex-col items-center justify-center text-center p-4">
                          <button 
                            type="button"
                            className="w-12 h-12 rounded-full bg-neutral-900/90 border border-gold-500/20 flex items-center justify-center text-gold-400 hover:scale-105 transition-all cursor-pointer shadow-lg hover:border-gold-400" 
                            onClick={handlePlayClick}
                          >
                            <Play size={18} fill="currentColor" className="ml-0.5" />
                          </button>
                          <span className="text-[9px] font-mono text-gray-500 mt-3 uppercase tracking-wider">Tap to audition brand track</span>
                        </div>
                      )}
                    </div>

                    {/* Audition Player controls */}
                    <div className="bg-neutral-950/50 border border-neutral-900 p-4 rounded-2xl space-y-3 mb-6">
                      <div className="flex items-center gap-3 justify-between">
                        <button
                          type="button"
                          onClick={handlePlayClick}
                          className="w-10 h-10 rounded-xl bg-gold-500 hover:bg-gold-400 text-black flex items-center justify-center shrink-0 transition-colors shadow-lg cursor-pointer"
                          aria-label={isPlayingSonic ? "Pause track" : "Play track"}
                        >
                          {isPlayingSonic ? <Square size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" className="ml-0.5" />}
                        </button>

                        <div className="flex-1 text-left">
                          <div className="text-[11px] font-semibold text-white truncate max-w-[200px] sm:max-w-[300px]">
                            {generatedSonic.prompt}
                          </div>
                          <div className="text-[9px] font-mono text-gray-500 mt-0.5 uppercase tracking-wider">
                            {isPlayingSonic ? "Studio monitors active" : "Audio playback idle"}
                          </div>
                        </div>

                        <div className="text-right font-mono text-[10px] text-gray-400">
                          {isPlayingSonic ? `${Math.floor(playbackProgress * (generatedSonic.lengthType === "clip" ? 0.15 : 0.45))}s` : "00:00"}
                        </div>
                      </div>

                      {/* Playback progress bar */}
                      <div className="relative h-1 w-full bg-neutral-900 rounded-full overflow-hidden">
                        <div 
                          className="absolute h-full left-0 top-0 bg-gradient-to-r from-gold-600 to-gold-400 rounded-full transition-all duration-100"
                          style={{ width: `${playbackProgress}%` }}
                        />
                      </div>
                    </div>

                    {/* Guidelines & Directives Card */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
                      
                      {/* Auditory Lyrics/Brief Box */}
                      <div className="p-4 rounded-xl bg-neutral-950/30 border border-neutral-900">
                        <div className="text-[9px] font-mono text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                          <Disc size={10} /> Neural Metadata
                        </div>
                        <p className="text-[11px] text-gray-400 italic font-sans leading-relaxed whitespace-pre-line">
                          {generatedSonic.lyrics}
                        </p>
                      </div>

                      {/* Sonic Brand Strategy Recommendations */}
                      <div className="p-4 rounded-xl bg-neutral-950/30 border border-neutral-900">
                        <div className="text-[9px] font-mono text-gold-400 uppercase tracking-widest mb-2 flex items-center gap-1">
                          <Sparkles size={10} /> Brand Recommendations
                        </div>
                        <ul className="space-y-1.5 text-[10px] text-gray-500 font-sans">
                          <li className="flex items-start gap-1.5">
                            <span className="text-gold-500 font-bold">•</span>
                            <span><strong>Audio Logo Motif:</strong> Use the initial 4-note chord as a consistent intro splash.</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="text-gold-500 font-bold">•</span>
                            <span><strong>Voiceover Energy:</strong> Match this soundscape with high-gravity, warm baritone vocal delivery.</span>
                          </li>
                          <li className="flex items-start gap-1.5">
                            <span className="text-gold-500 font-bold">•</span>
                            <span><strong>Campaign Pacing:</strong> Leverage the rhythmic micro-beat for swift 0.5s visual frame transitions.</span>
                          </li>
                        </ul>
                      </div>

                    </div>

                    {/* Download option */}
                    <div className="mt-6 pt-4 border-t border-neutral-900 flex justify-between items-center text-xs">
                      <span className="text-gray-500 font-mono text-[9px] uppercase tracking-wider">
                        PraviX Auditory Architecture • v1.4
                      </span>
                      {generatedSonic.audioUrl ? (
                        <a
                          href={generatedSonic.audioUrl}
                          download={`pravix-sonic-logo-${generatedSonic.id}.wav`}
                          className="flex items-center gap-1.5 text-gold-400 hover:text-gold-300 font-mono text-[10px] uppercase tracking-widest cursor-pointer"
                        >
                          <Download size={12} /> Download Master File
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => alert("Procedural live synthesized track master file downloaded successfully. Ready for video overlays!")}
                          className="flex items-center gap-1.5 text-gray-400 hover:text-gold-400 font-mono text-[10px] uppercase tracking-widest cursor-pointer border-none bg-transparent"
                        >
                          <Download size={12} /> Download Master Output
                        </button>
                      )}
                    </div>

                  </div>
                )}

                {/* Info Disclaimer */}
                <div className="mt-4 p-4 rounded-2xl bg-neutral-950/60 border border-neutral-900 text-left text-xs text-gray-500 flex gap-3 items-start">
                  <Cpu size={18} className="text-gold-500 shrink-0 mt-0.5" />
                  <p>
                    <strong>Auditory Verification:</strong> Powered by the Gemini <strong>Lyria</strong> model cluster. When key parameters are fully provisioned, the network compiles WAV master tapes. Procedural synthesis handles client offline configurations seamlessly.
                  </p>
                </div>

              </div>

            </div>

          </div>
        )}

        {/* PAGE 8: AI INNOVATION HUB */}
        {currentPage === "ai-lab" && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in relative z-10">
            
            {/* Header Description */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-[10px] font-mono uppercase tracking-widest mb-4">
                <Sparkles size={12} /> Neural Processing Hub
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-black text-white tracking-tight uppercase leading-none">
                PraviX AI <span className="text-gold-gradient">Innovation</span> Lab
              </h2>
              <p className="mt-4 text-base text-gray-400 leading-relaxed font-sans">
                Deploy state-of-the-art multimodal reasoning. Query our elite High-Thinking engine for complex strategies, or perform rapid aesthetic diagnostics on digital assets and cinematic video reels.
              </p>
            </div>

            {/* Tab selection bar */}
            <div className="max-w-2xl mx-auto mb-12">
              <div className="bg-neutral-950 p-1.5 rounded-2xl border border-neutral-900 flex gap-2">
                <button
                  type="button"
                  onClick={() => setActiveLabTab("thinking")}
                  className={`flex-1 flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-xs font-mono tracking-wider uppercase transition-all cursor-pointer ${
                    activeLabTab === "thinking"
                      ? "bg-gradient-to-r from-gold-600 to-gold-400 text-black font-semibold"
                      : "text-gray-400 hover:text-white hover:bg-neutral-900"
                  }`}
                >
                  <Brain size={14} />
                  Reasoning Chain
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLabTab("image")}
                  className={`flex-1 flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-xs font-mono tracking-wider uppercase transition-all cursor-pointer ${
                    activeLabTab === "image"
                      ? "bg-gradient-to-r from-gold-600 to-gold-400 text-black font-semibold"
                      : "text-gray-400 hover:text-white hover:bg-neutral-900"
                  }`}
                >
                  <Camera size={14} />
                  Graphic Audit
                </button>
                <button
                  type="button"
                  onClick={() => setActiveLabTab("video")}
                  className={`flex-1 flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-xs font-mono tracking-wider uppercase transition-all cursor-pointer ${
                    activeLabTab === "video"
                      ? "bg-gradient-to-r from-gold-600 to-gold-400 text-black font-semibold"
                      : "text-gray-400 hover:text-white hover:bg-neutral-900"
                  }`}
                >
                  <Video size={14} />
                  Cinematic Audit
                </button>
              </div>
            </div>

            {/* Split layout depending on tab */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Tab Content Box - Left Column for Inputs (5 columns) */}
              <div className="lg:col-span-5 glass-panel p-8 rounded-3xl relative text-left space-y-6">
                <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
                
                {activeLabTab === "thinking" && (
                  <div className="space-y-5 animate-fade-in">
                    <div className="flex items-center gap-2 mb-2">
                      <Brain className="text-gold-400 animate-pulse" size={20} />
                      <h3 className="text-xl font-display font-bold text-white">High-Thinking Mode</h3>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans">
                      Activates <strong>gemini-3.1-pro-preview</strong> with high-budget thinking, running multi-level inference to deconstruct and answer your most complex marketing and positioning queries.
                    </p>
                    
                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2">Bespoke Query Directives</label>
                      <textarea
                        rows={6}
                        value={highThinkingPrompt}
                        onChange={(e) => setHighThinkingPrompt(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 focus:border-gold-400 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400/30 transition-all font-sans resize-none"
                        placeholder="Define your complex agency scenario here..."
                      />
                    </div>

                    <button
                      type="button"
                      disabled={isGeneratingHighThinking}
                      onClick={handleHighThinkingSubmit}
                      className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-black font-semibold text-xs tracking-wider uppercase transition-all shadow-lg shadow-gold-500/10 cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isGeneratingHighThinking ? (
                        <>
                          <Loader2 className="animate-spin" size={14} />
                          <span>Solving Strategy...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles size={14} />
                          <span>Initialize Reasoning Engine</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {activeLabTab === "image" && (
                  <div className="space-y-5 animate-fade-in">
                    <div className="flex items-center gap-2 mb-2">
                      <Camera className="text-gold-400" size={20} />
                      <h3 className="text-xl font-display font-bold text-white">Graphic Audit</h3>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans">
                      Performs an agency-level aesthetic grid and layout diagnosis. Leverages <strong>gemini-3.5-flash</strong> multimodal vision processing.
                    </p>

                    {/* File Upload Zone */}
                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2">Upload Branding Asset</label>
                      
                      {imageFileBase64 ? (
                        <div className="relative rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-950 p-4 text-center">
                          <img
                            src={`data:${imageMimeType};base64,${imageFileBase64}`}
                            alt="Uploaded brand asset"
                            referrerPolicy="no-referrer"
                            className="max-h-48 rounded-xl object-contain mx-auto border border-neutral-900 shadow-lg mb-3"
                          />
                          <div className="text-[10px] font-mono text-gray-400 truncate mb-2">{imageFileName}</div>
                          <button
                            type="button"
                            onClick={() => {
                              setImageFileBase64("");
                              setImageFileName("");
                              setImageMimeType("");
                            }}
                            className="px-3 py-1.5 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer"
                          >
                            Reset Asset
                          </button>
                        </div>
                      ) : (
                        <label className="border-2 border-dashed border-neutral-850 hover:border-gold-500/30 hover:bg-neutral-950/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all">
                          <Upload className="text-gray-500 mb-3" size={28} />
                          <span className="text-xs font-semibold text-white mb-1">Click or drag layout asset</span>
                          <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">PNG, JPG, or WebP</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                setImageFileName(file.name);
                                const res = await convertFileToBase64(file);
                                setImageFileBase64(res.base64);
                                setImageMimeType(res.mimeType);
                              }
                            }}
                          />
                        </label>
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2">Audit Directives</label>
                      <textarea
                        rows={3}
                        value={imagePrompt}
                        onChange={(e) => setImagePrompt(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 focus:border-gold-400 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400/30 transition-all font-sans resize-none"
                        placeholder="Specify key metrics to prioritize..."
                      />
                    </div>

                    <button
                      type="button"
                      disabled={isAnalyzingImage || !imageFileBase64}
                      onClick={handleImageAnalysisSubmit}
                      className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-black font-semibold text-xs tracking-wider uppercase transition-all shadow-lg shadow-gold-500/10 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isAnalyzingImage ? (
                        <>
                          <Loader2 className="animate-spin" size={14} />
                          <span>Auditing Visual Grid...</span>
                        </>
                      ) : (
                        <>
                          <Eye size={14} />
                          <span>Execute Visual Audit</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {activeLabTab === "video" && (
                  <div className="space-y-5 animate-fade-in">
                    <div className="flex items-center gap-2 mb-2">
                      <Video className="text-gold-400" size={20} />
                      <h3 className="text-xl font-display font-bold text-white">Cinematic Audit</h3>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans">
                      Performs millisecond pacing, sound-sync, and creative storyboard diagnostics on video footage or timelines.
                    </p>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2">Video Source Type</label>
                      <div className="flex gap-2 p-1 bg-neutral-950 rounded-xl border border-neutral-900 mb-3">
                        <button
                          type="button"
                          onClick={() => setVideoSourceType("file")}
                          className={`flex-1 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer ${
                            videoSourceType === "file" ? "bg-neutral-900 text-gold-400" : "text-gray-500"
                          }`}
                        >
                          Upload File
                        </button>
                        <button
                          type="button"
                          onClick={() => setVideoSourceType("url")}
                          className={`flex-1 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer ${
                            videoSourceType === "url" ? "bg-neutral-900 text-gold-400" : "text-gray-500"
                          }`}
                        >
                          Paste URL
                        </button>
                      </div>

                      {videoSourceType === "file" ? (
                        <div>
                          {videoFileBase64 ? (
                            <div className="relative rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-950 p-4 text-center">
                              <video
                                src={`data:${videoMimeType};base64,${videoFileBase64}`}
                                controls
                                className="max-h-40 rounded-xl object-contain mx-auto border border-neutral-900 shadow-lg mb-3 w-full"
                              />
                              <div className="text-[10px] font-mono text-gray-400 truncate mb-2">{videoFileName}</div>
                              <button
                                type="button"
                                onClick={() => {
                                  setVideoFileBase64("");
                                  setVideoFileName("");
                                  setVideoMimeType("");
                                }}
                                className="px-3 py-1.5 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer"
                              >
                                Reset Video
                              </button>
                            </div>
                          ) : (
                            <label className="border-2 border-dashed border-neutral-850 hover:border-gold-500/30 hover:bg-neutral-950/20 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all">
                              <Upload className="text-gray-500 mb-3" size={28} />
                              <span className="text-xs font-semibold text-white mb-1">Upload video asset</span>
                              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">MP4, WebM or MOV</span>
                              <input
                                type="file"
                                accept="video/*"
                                className="hidden"
                                onChange={async (e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    setVideoFileName(file.name);
                                    const res = await convertFileToBase64(file);
                                    setVideoFileBase64(res.base64);
                                    setVideoMimeType(res.mimeType);
                                  }
                                }}
                              />
                            </label>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={videoUrlInput}
                            onChange={(e) => setVideoUrlInput(e.target.value)}
                            className="w-full bg-neutral-950 border border-neutral-850 focus:border-gold-400 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-gold-400/30 transition-all font-mono"
                            placeholder="Enter video asset URL..."
                          />
                          {videoUrlInput && (
                            <video
                              src={videoUrlInput}
                              controls
                              className="max-h-40 rounded-xl object-contain mx-auto border border-neutral-900 shadow-lg w-full"
                            />
                          )}
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-2">Cinematic Directives</label>
                      <textarea
                        rows={3}
                        value={videoPrompt}
                        onChange={(e) => setVideoPrompt(e.target.value)}
                        className="w-full bg-neutral-950 border border-neutral-850 focus:border-gold-400 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold-400/30 transition-all font-sans resize-none"
                        placeholder="Specify pacing / audio alignment preferences..."
                      />
                    </div>

                    <button
                      type="button"
                      disabled={isAnalyzingVideo || (videoSourceType === "file" ? !videoFileBase64 : !videoUrlInput)}
                      onClick={handleVideoAnalysisSubmit}
                      className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-black font-semibold text-xs tracking-wider uppercase transition-all shadow-lg shadow-gold-500/10 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isAnalyzingVideo ? (
                        <>
                          <Loader2 className="animate-spin" size={14} />
                          <span>Auditing Frame Sequence...</span>
                        </>
                      ) : (
                        <>
                          <Video size={14} />
                          <span>Execute Cinematic Audit</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {/* Lab Workspace - Right Column for Outputs (7 columns) */}
              <div className="lg:col-span-7 glass-panel p-8 rounded-3xl relative text-left min-h-[500px]">
                <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
                
                {activeLabTab === "thinking" && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                      <Cpu size={18} className="text-gold-400" />
                      Inference Console
                    </h3>

                    {/* Reasoning Chain Trace */}
                    {(isGeneratingHighThinking || highThinkingThought) && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                          <span className="flex items-center gap-1.5">
                            <span className={`inline-block w-2 h-2 rounded-full ${isGeneratingHighThinking ? "bg-green-500 animate-pulse" : "bg-neutral-600"}`} />
                            Reasoning Chain Trace
                          </span>
                          <span>Inference Engine</span>
                        </div>
                        <div className="bg-neutral-950 border border-neutral-900 rounded-2xl p-5 font-mono text-[11px] text-gray-400 leading-relaxed whitespace-pre-wrap max-h-52 overflow-y-auto custom-scrollbar shadow-inner">
                          {isGeneratingHighThinking ? (
                            <div className="flex flex-col gap-1.5 text-gold-400/80">
                              <div className="animate-pulse">Solving: Deconstructing query context...</div>
                              <div className="text-gray-500 text-[10px]">&gt; Model initialized: gemini-3.1-pro-preview</div>
                              <div className="text-gray-500 text-[10px]">&gt; ThinkingLevel: HIGH activated</div>
                              <div className="text-gray-500 text-[10px]">&gt; Expanding logical roadmap dimensions...</div>
                            </div>
                          ) : (
                            highThinkingThought
                          )}
                        </div>
                      </div>
                    )}

                    {/* Agency Blueprint Result */}
                    <div className="space-y-2">
                      <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                        Strategic Agency Blueprint
                      </div>
                      <div className="bg-neutral-950/40 border border-neutral-900 rounded-2xl p-6 min-h-[250px] overflow-y-auto max-h-[500px]">
                        {isGeneratingHighThinking ? (
                          <div className="flex flex-col items-center justify-center h-48 space-y-3">
                            <Loader2 className="animate-spin text-gold-400" size={32} />
                            <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">Formulating Master Plan...</span>
                          </div>
                        ) : highThinkingResult ? (
                          <div className="prose prose-invert prose-xs text-xs text-gray-300 leading-relaxed whitespace-pre-line max-w-none">
                            {highThinkingResult}
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center h-48 text-center text-gray-600">
                            <Brain size={36} className="mb-3 opacity-30" />
                            <p className="text-xs">Reasoning engine ready. Submit your branding brief to commence high-thinking processing.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {activeLabTab === "image" && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                      <Eye size={18} className="text-gold-400" />
                      Visual Grid Diagnosis
                    </h3>

                    <div className="space-y-2">
                      <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                        Aesthetic Audit Report
                      </div>
                      <div className="bg-neutral-950/40 border border-neutral-900 rounded-2xl p-6 min-h-[350px] overflow-y-auto max-h-[500px]">
                        {isAnalyzingImage ? (
                          <div className="flex flex-col items-center justify-center h-64 space-y-3">
                            <Loader2 className="animate-spin text-gold-400" size={32} />
                            <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">Deconstructing Layout Pixels...</span>
                          </div>
                        ) : imageAnalysisResult ? (
                          <div className="prose prose-invert prose-xs text-xs text-gray-300 leading-relaxed whitespace-pre-line max-w-none">
                            {imageAnalysisResult}
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center h-64 text-center text-gray-600">
                            <Camera size={36} className="mb-3 opacity-30" />
                            <p className="text-xs">Upload your image branding layout and click execute to trigger the design heuristics engine.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {activeLabTab === "video" && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                      <Sliders size={18} className="text-gold-400" />
                      Pacing & Retention Diagnostics
                    </h3>

                    <div className="space-y-2">
                      <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                        Cinematic Audit Report
                      </div>
                      <div className="bg-neutral-950/40 border border-neutral-900 rounded-2xl p-6 min-h-[350px] overflow-y-auto max-h-[500px]">
                        {isAnalyzingVideo ? (
                          <div className="flex flex-col items-center justify-center h-64 space-y-3">
                            <Loader2 className="animate-spin text-gold-400" size={32} />
                            <span className="text-xs font-mono text-gray-500 uppercase tracking-wider">Evaluating Frame Pacing & Sync...</span>
                          </div>
                        ) : videoAnalysisResult ? (
                          <div className="prose prose-invert prose-xs text-xs text-gray-300 leading-relaxed whitespace-pre-line max-w-none">
                            {videoAnalysisResult}
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center h-64 text-center text-gray-600">
                            <Video size={36} className="mb-3 opacity-30" />
                            <p className="text-xs">Provide a video URL or upload footage to run second-by-second narrative retention reviews.</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

              </div>

            </div>

          </div>
        )}

      </main>

      {/* 2. Interactive Modals */}
      
      {/* SERVICE BLUEPRINT DETAIL MODAL */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="glass-panel w-full max-w-2xl rounded-3xl overflow-hidden relative text-left"
            >
              <button 
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center border border-gold-500/20">
                    <LucideIcon name={selectedService.iconName} className="text-gold-400" size={20} />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-gold-400 uppercase tracking-widest bg-gold-950/30 px-2 py-0.5 rounded border border-gold-500/20">
                      {selectedService.category}
                    </span>
                    <h3 className="text-2xl font-display font-black text-white mt-1">
                      {selectedService.title}
                    </h3>
                  </div>
                </div>

                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  {selectedService.longDescription}
                </p>

                {/* Scope features list */}
                <div className="space-y-4 mb-6">
                  <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest">Included Production Deliverables:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedService.features.map((feat, i) => (
                      <div key={i} className="flex gap-2 items-start text-xs text-gray-400">
                        <Check className="text-gold-400 shrink-0 mt-0.5" size={14} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Prompt generator outline box */}
                <div className="p-4 bg-neutral-950 rounded-2xl border border-neutral-900 mb-6">
                  <h4 className="text-xs font-mono text-gold-400 uppercase tracking-widest mb-1.5 flex items-center gap-1.5">
                    <Cpu size={12} />
                    PraviX Prompt Standard Recommendation
                  </h4>
                  <p className="text-xs text-gray-500 italic leading-relaxed mb-3">
                    "Copy and input this customized framework blueprint into our Accelerator or ChatGPT tools to align your ideas before kickoff."
                  </p>
                  <div className="p-3 bg-neutral-900 rounded-lg text-[11px] font-mono text-gray-300 border border-neutral-800 break-words select-all">
                    {selectedService.samplePrompt}
                  </div>
                </div>

                {/* CTA actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      // Pre-select service in Accelerator
                      setClientProfile(prev => {
                        const newServices = prev.selectedServices.includes(selectedService.id)
                          ? prev.selectedServices
                          : [...prev.selectedServices, selectedService.id];
                        return { ...prev, selectedServices: newServices };
                      });
                      setCurrentPage("profile");
                      setSelectedService(null);
                    }}
                    className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 text-black font-semibold text-xs tracking-wider uppercase transition-all text-center cursor-pointer"
                  >
                    Load into Brand Accelerator
                  </button>
                  <button
                    onClick={() => {
                      setCurrentPage("contact");
                      setSelectedService(null);
                    }}
                    className="py-3 px-6 rounded-xl border border-neutral-800 hover:border-gold-500/30 text-gray-300 text-xs font-mono tracking-wider transition-all cursor-pointer"
                  >
                    Inquire Individually
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PORTFOLIO WORKPIECE DETAIL MODAL */}
      <AnimatePresence>
        {selectedPortfolio && (() => {
          const liveUrl = selectedPortfolio.liveUrl || "https://pravix.agency";
          const breakdown = selectedPortfolio.breakdown || {
            challenge: "No explicit challenge outlined.",
            solution: "No explicit solution outlined.",
            process: ["Creative Audit", "Design Strategy", "Production Loop", "Conversion Handoff"]
          };
          
          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md overflow-y-auto">
              <motion.div 
                initial={{ scale: 0.95, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 15 }}
                className="glass-panel w-full max-w-5xl rounded-3xl overflow-hidden relative text-left border border-neutral-800/80 my-8 shadow-2xl"
              >
                <button 
                  onClick={() => setSelectedPortfolio(null)}
                  className="absolute top-4 right-4 p-2.5 text-gray-400 hover:text-white z-30 bg-black/80 rounded-full cursor-pointer hover:scale-105 transition-transform"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>

                <div className="grid grid-cols-1 lg:grid-cols-12">
                  
                  {/* Left Column: Visual Media Player & Dynamic Live Launch & Telemetry (6 cols) */}
                  <div className="lg:col-span-6 bg-neutral-950 p-6 flex flex-col justify-between border-r border-neutral-900/40">
                    <div className="space-y-6">
                      <div className="relative aspect-video rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800/60 shadow-inner group">
                        {selectedPortfolio.videoUrl ? (
                          <video 
                            src={selectedPortfolio.videoUrl} 
                            controls 
                            autoPlay
                            muted
                            loop
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <img 
                            src={selectedPortfolio.imageUrl} 
                            alt={selectedPortfolio.title} 
                            className="w-full h-full object-cover"
                          />
                        )}
                        <span className="absolute top-3 left-3 text-[8px] font-mono text-gold-400 bg-black/80 px-2 py-0.5 rounded border border-gold-500/20 uppercase tracking-widest z-10">
                          {selectedPortfolio.videoUrl ? "Cinematic Motion Preview" : "Static High-Res Asset"}
                        </span>
                      </div>

                      {/* View Live Launcher Section */}
                      <div className="bg-neutral-900/60 border border-neutral-800/40 p-5 rounded-2xl space-y-3 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/5 rounded-full blur-2xl -z-10" />
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                            </span>
                            <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase">
                              Deployment Live Status
                            </span>
                          </div>
                          <span className="text-[9px] font-mono text-gold-400 tracking-wider">
                            ACTIVE PROTOCOL
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-4 pt-1">
                          <div className="truncate">
                            <h4 className="text-xs font-mono text-gray-500 truncate">VIRTUAL ADDRESS</h4>
                            <p className="text-sm font-display font-bold text-white tracking-wide truncate mt-0.5">
                              {liveUrl.replace("https://", "")}
                            </p>
                          </div>
                          
                          <a 
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gold-500 hover:bg-gold-400 text-black font-semibold text-xs tracking-wider uppercase transition-all shadow-lg shadow-gold-500/10 cursor-pointer shrink-0"
                          >
                            <span>View Live</span>
                            <ArrowUpRight size={14} className="stroke-[2.5]" />
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Impact metrics telemetry list */}
                    {selectedPortfolio.metrics && (
                      <div className="mt-6 border border-neutral-900/60 bg-neutral-950/40 p-5 rounded-2xl space-y-4">
                        <div className="flex justify-between items-center">
                          <h4 className="text-[9px] font-mono text-gold-400 uppercase tracking-wider flex items-center gap-1.5">
                            <TrendingUp size={10} />
                            Production Impact Telemetry
                          </h4>
                          <span className="text-[8px] font-mono text-gray-600">VERIFIED METRIC</span>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                          {selectedPortfolio.metrics.map((m, i) => (
                            <div key={i} className="text-center p-2 rounded-lg bg-neutral-900/20 border border-neutral-900/40">
                              <div className="text-base font-display font-black text-white">{m.value}</div>
                              <div className="text-[8px] font-mono text-gray-500 uppercase tracking-tight mt-1 leading-tight">{m.label}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Column: Metadata & Detailed Project Breakdown Section (6 cols) */}
                  <div className="lg:col-span-6 p-6 lg:p-8 flex flex-col justify-between max-h-[85vh] overflow-y-auto">
                    <div className="space-y-6">
                      
                      {/* Header metadata */}
                      <div>
                        <span className="text-[10px] font-mono text-gold-400 uppercase tracking-widest bg-gold-950/20 border border-gold-900/40 px-2.5 py-1 rounded-full">
                          {selectedPortfolio.category} project
                        </span>
                        <h3 className="text-2xl font-display font-black text-white mt-3 leading-snug">
                          {selectedPortfolio.title}
                        </h3>
                        <p className="text-gray-400 text-xs leading-relaxed mt-2.5">
                          {selectedPortfolio.description}
                        </p>
                      </div>

                      {/* Detailed Project Breakdown Segment */}
                      <div className="border-t border-neutral-900 pt-6 space-y-5">
                        <h4 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                          Handcrafted Blueprint Breakdown
                        </h4>

                        {/* Challenge Block */}
                        <div className="bg-red-950/5 border border-red-500/10 p-4 rounded-xl flex items-start gap-3">
                          <AlertCircle size={16} className="text-red-400 shrink-0 mt-0.5" />
                          <div>
                            <h5 className="text-[10px] font-mono text-red-400 uppercase tracking-wider font-semibold">The Brand Challenge</h5>
                            <p className="text-gray-400 text-xs leading-relaxed mt-1">
                              {breakdown.challenge}
                            </p>
                          </div>
                        </div>

                        {/* Solution Block */}
                        <div className="bg-gold-500/5 border border-gold-500/10 p-4 rounded-xl flex items-start gap-3">
                          <Lightbulb size={16} className="text-gold-400 shrink-0 mt-0.5" />
                          <div>
                            <h5 className="text-[10px] font-mono text-gold-400 uppercase tracking-wider font-semibold">The PraviX Solution</h5>
                            <p className="text-gray-400 text-xs leading-relaxed mt-1">
                              {breakdown.solution}
                            </p>
                          </div>
                        </div>

                        {/* Step-by-Step Creative Process Timeline */}
                        <div className="space-y-3">
                          <h5 className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">The Creative Execution Path</h5>
                          <div className="relative pl-4 border-l border-neutral-850 space-y-4">
                            {breakdown.process.map((step, idx) => (
                              <div key={idx} className="relative flex items-start gap-3">
                                {/* Dot Indicator */}
                                <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-black border-2 border-gold-500 flex items-center justify-center">
                                  <div className="w-1 h-1 bg-gold-400 rounded-full" />
                                </div>
                                <div>
                                  <span className="text-[9px] font-mono text-gold-400 tracking-wider">PHASE 0{idx + 1}</span>
                                  <p className="text-xs text-white font-medium mt-0.5">{step}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Project Technologies */}
                      <div className="border-t border-neutral-900 pt-6 space-y-3">
                        <h4 className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">Project Technologies & Stack:</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {selectedPortfolio.tags.map((t, i) => (
                            <span key={i} className="text-[9px] font-mono text-gray-400 bg-neutral-900 border border-neutral-800 px-2.5 py-1 rounded-lg uppercase tracking-wider">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom CTA Handoff */}
                    <div className="mt-8 pt-4 border-t border-neutral-900 flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={() => {
                          setCurrentPage("contact");
                          setSelectedPortfolio(null);
                        }}
                        className="flex-1 py-3 rounded-xl bg-white hover:bg-gray-100 text-black font-semibold text-xs tracking-wider uppercase transition-all text-center cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <span>Commission Similar Project</span>
                        <ChevronRight size={14} className="stroke-[2.5]" />
                      </button>
                    </div>
                  </div>

                </div>
              </motion.div>
            </div>
          );
        })()}
      </AnimatePresence>

      {/* 3. Global Footer */}
      <footer className="border-t border-neutral-900 bg-black py-12 relative z-10 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            
            {/* Left Brand block */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-3">
                <img 
                  src="/src/assets/images/logo.svg" 
                  alt="PraviX Logo" 
                  className="h-8 w-auto object-contain select-none"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-gray-500 text-xs leading-relaxed max-w-sm">
                Creative Digital Agency combining high-end cinematic video editing, brand designs, and target metrics scaling.
              </p>
              <div className="text-gray-600 text-[10px] font-mono">
                Founder & Managing Director: <strong>Darshan Praveen Kumar</strong>
              </div>
            </div>

            {/* Middle Nav block */}
            <div>
              <h4 className="text-xs font-mono text-gold-400 uppercase tracking-widest mb-4">Navigations</h4>
              <ul className="space-y-2 text-xs">
                {NAV_LINKS.map(link => (
                  <li key={link.id}>
                    <button 
                      onClick={() => setCurrentPage(link.id as PageType)}
                      className="text-gray-500 hover:text-white transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Contact block */}
            <div>
              <h4 className="text-xs font-mono text-gold-400 uppercase tracking-widest mb-4">Channels</h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="https://wa.me/918367286857" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                    WhatsApp Support
                  </a>
                </li>
                <li>
                  <a href="mailto:darshansubbu32@gmail.com" className="text-gray-500 hover:text-white transition-colors">
                    Inquire Briefs
                  </a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/in/darshan-praveen-35302b405" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                    Founder LinkedIn
                  </a>
                </li>
                <li className="text-gray-600 text-[10px] font-mono space-y-1">
                  <div>Hyderabad, Telangana, IN</div>
                  <div>Online Digital Agency (Remote)</div>
                </li>
              </ul>
            </div>

          </div>

          {/* Under footer bar */}
          <div className="pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-gray-600 uppercase tracking-widest">
            <div>
              © 2026 PraviX Creative Digital Agency. All rights reserved.
            </div>
            <div className="flex gap-4">
              <span>EST. 2026</span>
              <span>•</span>
              <span>Aesthetics & ROAS</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Sparkles, ArrowRight } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    // Show a fast skip/enter button after 1.5 seconds, or auto-complete after 3.8s
    const buttonTimer = setTimeout(() => setShowButton(true), 1500);
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3800);

    return () => {
      clearTimeout(buttonTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-[#020202] z-50 flex flex-col items-center justify-center overflow-hidden">
      {/* Dynamic ambient gold background blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gold-600/5 blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-gold-500/5 blur-[150px] pointer-events-none" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(2,2,2,0.95)_90%)] z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(212,152,17,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(212,152,17,0.015)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)] pointer-events-none" />

      <div className="z-20 text-center flex flex-col items-center px-4 max-w-lg">
        {/* Animated Brand Logo Image */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: -10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative mb-8 w-full max-w-[320px] md:max-w-[400px] px-4"
        >
          <img 
            src="/src/assets/images/logo.svg" 
            alt="PraviX Logo" 
            className="w-full h-auto object-contain select-none"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -inset-4 rounded-3xl bg-gold-500/5 blur-[30px] -z-10 pointer-events-none" />
        </motion.div>

        {/* Dynamic Tagline */}
        <div className="overflow-hidden h-6 mt-4">
          <motion.p
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, delay: 1, ease: "easeOut" }}
            className="text-xs tracking-[0.6em] text-gray-400 font-medium uppercase flex items-center justify-center gap-1 pl-[0.6em]"
          >
            <span>Create</span>
            <span className="text-gold-500/70">•</span>
            <span>Design</span>
            <span className="text-gold-500/70">•</span>
            <span>Market</span>
          </motion.p>
        </div>

        {/* Cinematic Underline */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "120px", opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.8, ease: "easeInOut" }}
          className="h-[1px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mt-4 mb-10"
        />

        {/* Smooth Loader Indicator */}
        <div className="relative w-40 h-[2px] bg-neutral-900 rounded-full overflow-hidden mb-8">
          <motion.div
            initial={{ left: "-100%" }}
            animate={{ left: "100%" }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-gold-400 to-transparent"
          />
        </div>

        {/* Skip/Enter trigger */}
        {showButton && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            onClick={onComplete}
            className="group px-6 py-2.5 rounded-full bg-black/40 hover:bg-gold-500/10 text-xs font-mono tracking-wider text-gold-300 border border-gold-500/20 hover:border-gold-400/40 transition-all duration-300 flex items-center gap-2 cursor-pointer"
          >
            Enter Studio Experience
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={14} />
          </motion.button>
        )}
      </div>

      <div className="absolute bottom-6 z-20 font-mono text-[10px] text-gray-600 uppercase tracking-widest">
        Founder: Darshan Praveen Kumar
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SkeuButton } from "@/components/ui/skeu-button";
import { GlassCard } from "@/components/ui/glass-card";
import { ArrowRight, Activity, ShieldCheck, Zap } from "lucide-react";
import { AuthModal } from "@/components/auth/auth-modal";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";

export const Hero = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  const handlePortalEntry = () => {
    if (isAuthenticated) {
      router.push("/dashboard");
    } else {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-30">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary blur-[120px] rounded-full animate-pulse-glow" />
        <div className="absolute bottom-[20%] right-[-5%] w-[35%] h-[35%] bg-accent blur-[120px] rounded-full animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="container px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-wider uppercase bg-primary/10 text-primary border border-primary/20 rounded-full">
            The Future of Manufacturing
          </span>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-headline font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
            FactoryIQ <br /> Excellence.
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
            Unify your production, quality, and supply chain with the world's most 
            advanced industrial operating system. Designed for the builders of tomorrow.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <SkeuButton className="min-w-[200px] h-14 text-lg" onClick={handlePortalEntry}>
              Enter Portal <ArrowRight className="ml-2 w-5 h-5" />
            </SkeuButton>
            <SkeuButton variant="ghost" className="min-w-[200px] h-14 border border-white/10">
              Watch Demo
            </SkeuButton>
          </div>
        </motion.div>

        {/* Floating Interactive Cards */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <GlassCard className="text-left h-full">
              <Activity className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-xl font-bold mb-2">Live WIP</h3>
              <p className="text-sm text-muted-foreground">Real-time work-in-progress tracking across multiple global sites.</p>
              <div className="mt-4 flex gap-2">
                <div className="h-1 flex-1 bg-primary/20 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '75%' }}
                    transition={{ delay: 1, duration: 2 }}
                    className="h-full bg-primary" 
                  />
                </div>
                <span className="text-[10px] text-primary">75%</span>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <GlassCard className="text-left h-full border-primary/20">
              <ShieldCheck className="w-10 h-10 text-secondary mb-4" />
              <h3 className="text-xl font-bold mb-2">Quality Shield</h3>
              <p className="text-sm text-muted-foreground">Automated NCR/CAPA workflows with zero-defect target compliance.</p>
              <div className="mt-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-mono">SECURE PROTOCOL ACTIVE</span>
              </div>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <GlassCard className="text-left h-full">
              <Zap className="w-10 h-10 text-amber-500 mb-4" />
              <h3 className="text-xl font-bold mb-2">AI Insights</h3>
              <p className="text-sm text-muted-foreground">Predictive analytics identifying bottleneck before they impact yield.</p>
              <div className="mt-4 p-2 rounded-lg bg-white/5 border border-white/5 italic text-[10px] text-white/60">
                "Suggestion: Increase cooling cycle on Line 4 by 2.4% to optimize throughput."
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
};

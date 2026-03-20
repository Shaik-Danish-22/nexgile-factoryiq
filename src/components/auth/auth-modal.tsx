"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck, Factory, Microscope, Truck, Wrench, Lock, ArrowRight, Loader2 } from "lucide-react";
import { useAuth, UserRole } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ROLES: { role: UserRole; icon: any; desc: string; color: string }[] = [
  { role: "Admin", icon: ShieldCheck, desc: "Full system orchestration", color: "text-primary" },
  { role: "Production Manager", icon: Factory, desc: "Floor telemetry & yield", color: "text-blue-400" },
  { role: "Quality Engineer", icon: Microscope, desc: "NCR & audit intelligence", color: "text-emerald-400" },
  { role: "Supply Chain Manager", icon: Truck, desc: "Logistics & inventory", color: "text-amber-400" },
  { role: "Service Engineer", icon: Wrench, desc: "Lifecycle & RMA support", color: "text-rose-400" },
];

export const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleRoleSelect = async (role: UserRole) => {
    setIsLoggingIn(true);
    // Simulate premium loading
    await new Promise((resolve) => setTimeout(resolve, 1500));
    login(role);
    setIsLoggingIn(false);
    onClose();
    router.push("/dashboard");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-xl"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="w-full max-w-lg glass-card rounded-[2.5rem] p-8 relative pointer-events-auto border-white/10 shadow-[0_0_50px_rgba(79,48,232,0.15)] overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/20 blur-[80px] rounded-full pointer-events-none" />
              <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-accent/20 blur-[80px] rounded-full pointer-events-none" />

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/5 text-white/40 hover:text-white transition-all z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative z-10 space-y-8">
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center text-primary mx-auto mb-4">
                    <Lock className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight">System Access</h2>
                  <p className="text-muted-foreground text-sm">Select your professional persona to initialize session.</p>
                </div>

                <div className="space-y-3">
                  {ROLES.map((item, idx) => (
                    <motion.button
                      key={item.role}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => handleRoleSelect(item.role)}
                      disabled={isLoggingIn}
                      className={cn(
                        "w-full group flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-primary/40 hover:bg-white/[0.06] transition-all text-left disabled:opacity-50 disabled:cursor-not-allowed",
                        isLoggingIn && "grayscale"
                      )}
                    >
                      <div className={cn("w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center transition-transform group-hover:scale-110", item.color)}>
                        <item.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-sm leading-none mb-1">{item.role}</h4>
                        <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{item.desc}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-primary transition-colors group-hover:translate-x-1" />
                    </motion.button>
                  ))}
                </div>

                {isLoggingIn && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 bg-background/80 backdrop-blur-md flex flex-col items-center justify-center gap-4 z-20"
                  >
                    <Loader2 className="w-10 h-10 text-primary animate-spin" />
                    <p className="text-sm font-bold tracking-widest uppercase animate-pulse">Synchronizing Profiles...</p>
                  </motion.div>
                )}

                <div className="pt-4 text-center">
                  <p className="text-[10px] text-white/20 font-mono tracking-tighter uppercase">
                    FactoryIQ Secured Entry • Session ID: {Math.random().toString(36).substring(7).toUpperCase()}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

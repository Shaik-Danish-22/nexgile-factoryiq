
"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { Wrench, Shield, RotateCcw, Box, User, Clock } from "lucide-react";

export default function ServicePage() {
  const rmas = [
    { id: "RMA-901", user: "John Doe", status: "Received", part: "Control Module V2" },
    { id: "RMA-905", user: "Sarah Smith", status: "In Repair", part: "Battery Pack 10kw" },
    { id: "RMA-912", user: "Tech Corp", status: "Shipped", part: "Housing Assembly" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 max-w-7xl mx-auto"
    >
      <header>
        <h1 className="text-3xl font-bold">After-Sales & RMAs</h1>
        <p className="text-muted-foreground">Post-production lifecycle and warranty management.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="text-center">
          <RotateCcw className="w-8 h-8 text-primary mx-auto mb-4" />
          <h3 className="text-2xl font-bold">24</h3>
          <p className="text-sm text-muted-foreground">Active RMAs</p>
        </GlassCard>
        <GlassCard className="text-center">
          <Wrench className="w-8 h-8 text-secondary mx-auto mb-4" />
          <h3 className="text-2xl font-bold">4.2d</h3>
          <p className="text-sm text-muted-foreground">Avg. Repair Time</p>
        </GlassCard>
        <GlassCard className="text-center">
          <Shield className="w-8 h-8 text-emerald-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold">92%</h3>
          <p className="text-sm text-muted-foreground">Warranty Coverage</p>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="text-lg font-bold mb-6">Recent Return Requests</h3>
          <div className="space-y-4">
            {rmas.map((rma) => (
              <div key={rma.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 group hover:border-primary/50 transition-all">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-primary font-bold">{rma.id}</span>
                    <span className="text-xs text-muted-foreground">• {rma.user}</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Just now
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Box className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{rma.part}</span>
                  </div>
                  <span className="px-2 py-1 rounded-lg bg-primary/10 text-primary text-[10px] font-bold">
                    {rma.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-lg font-bold mb-6">Spare Parts Catalog</h3>
          <div className="grid grid-cols-2 gap-4">
             {[1, 2, 3, 4].map((i) => (
               <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-2">
                    <Box className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-xs font-bold text-center">Part #902-X{i}</p>
                  <p className="text-[10px] text-muted-foreground">140 in stock</p>
                  <button className="mt-3 w-full py-1.5 bg-primary/20 text-primary text-[10px] font-bold rounded-lg border border-primary/20 hover:bg-primary hover:text-white transition-all">
                    Allocate
                  </button>
               </div>
             ))}
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
}

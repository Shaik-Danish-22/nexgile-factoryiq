
"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { MessageSquare, Users, Paperclip, Send, Activity, Circle } from "lucide-react";

export default function CollaborationPage() {
  const messages = [
    { user: "Alex Vance", text: "Line B sensor data looks off. Checking calibration.", time: "10:45 AM" },
    { user: "Sarah Chen", text: "Agreed. Let's sync at the 11:00 AM standup.", time: "10:48 AM" },
    { user: "SystemBot", text: "New quality alert generated for Project Mars.", time: "11:02 AM" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8 max-w-7xl mx-auto h-[calc(100vh-8rem)] flex flex-col"
    >
      <header>
        <h1 className="text-3xl font-bold">Team Collaboration</h1>
        <p className="text-muted-foreground">Live engineering sync and activity feed.</p>
      </header>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
        <GlassCard className="lg:col-span-2 flex flex-col p-0 overflow-hidden">
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-primary" />
              <h3 className="font-bold">Engineering Channel</h3>
            </div>
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-primary/20 flex items-center justify-center text-[10px] font-bold">
                  {i}
                </div>
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-background bg-white/5 flex items-center justify-center text-[10px]">+5</div>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-4 ${m.user === 'SystemBot' ? 'opacity-60' : ''}`}>
                <div className="w-10 h-10 rounded-xl bg-white/5 flex-shrink-0 flex items-center justify-center text-xs font-bold">
                  {m.user.charAt(0)}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold">{m.user}</span>
                    <span className="text-[10px] text-muted-foreground">{m.time}</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-sm max-w-md">
                    {m.text}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-white/10 bg-white/[0.02]">
            <div className="relative">
              <input 
                placeholder="Type a message..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-24 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                <button className="p-2 text-muted-foreground hover:text-white transition-colors">
                  <Paperclip className="w-4 h-4" />
                </button>
                <button className="p-2 bg-primary text-white rounded-lg">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </GlassCard>

        <div className="space-y-6 flex flex-col">
          <GlassCard className="flex-1">
            <h3 className="text-sm font-bold mb-4 uppercase text-muted-foreground tracking-widest flex items-center gap-2">
              <Activity className="w-4 h-4" /> Live Activity
            </h3>
            <div className="space-y-4">
               {[1, 2, 3, 4, 5].map((a) => (
                 <div key={a} className="flex gap-3 text-sm">
                    <div className="mt-1 flex-shrink-0">
                      <Circle className="w-2 h-2 fill-primary text-primary" />
                    </div>
                    <div>
                      <span className="font-bold">Project Neo</span> file updated by <span className="text-primary">Marcus</span>
                      <p className="text-[10px] text-muted-foreground">2 mins ago</p>
                    </div>
                 </div>
               ))}
            </div>
          </GlassCard>
          
          <GlassCard>
             <h3 className="text-sm font-bold mb-4 uppercase text-muted-foreground tracking-widest">Shared Assets</h3>
             <div className="space-y-2">
               {["Drawings_v2.dwg", "Spec_Sheet.pdf", "Materials.xlsx"].map((f) => (
                 <div key={f} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-all">
                    <Paperclip className="w-4 h-4 text-primary" />
                    <span className="text-xs">{f}</span>
                 </div>
               ))}
             </div>
          </GlassCard>
        </div>
      </div>
    </motion.div>
  );
}

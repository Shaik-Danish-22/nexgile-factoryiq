"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { KPI_DATA, PROJECTS } from "@/lib/mock-data";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { TrendingUp, Users, Package, AlertCircle, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DashboardOverview() {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Executive Dashboard</h1>
          <p className="text-muted-foreground">Welcome back. Line efficiency is up 4% today.</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-lg text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Global Systems Nominal
          </div>
        </div>
      </header>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "OEE Yield", value: "94.2%", icon: TrendingUp, trend: "+2.1%", color: "text-primary" },
          { label: "Active WIP", value: "1,248", icon: Package, trend: "-12", color: "text-secondary" },
          { label: "Workforce", value: "842", icon: Users, trend: "+4", color: "text-amber-500" },
          { label: "Open NCRs", value: "3", icon: AlertCircle, trend: "Stable", color: "text-rose-500" },
        ].map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
          >
            <GlassCard className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={stat.color}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-medium text-emerald-400 flex items-center">
                  {stat.trend} <ArrowUpRight className="ml-0.5 w-3 h-3" />
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold tracking-tight">{stat.value}</h3>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2"
        >
          <GlassCard className="h-full">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-bold">Throughput Trends</h3>
              <select className="bg-white/5 border border-white/10 rounded-lg text-xs p-2 outline-none">
                <option>Last 30 Days</option>
                <option>Last 6 Months</option>
              </select>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={KPI_DATA}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#666', fontSize: 12 }} dy={10} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: '#16141F', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {KPI_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 5 ? 'hsl(var(--primary))' : 'rgba(79, 48, 232, 0.3)'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>

        {/* Project Tracker */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <GlassCard className="h-full">
            <h3 className="text-lg font-bold mb-6">Program Tracking</h3>
            <div className="space-y-6">
              {PROJECTS.map((project) => (
                <div key={project.id} className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-medium">{project.title}</span>
                    <span className="text-xs text-muted-foreground">{project.status}</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className={cn("h-full", project.color)}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 p-4 rounded-2xl bg-primary/5 border border-primary/10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="text-xs font-bold text-primary uppercase">AI Insight</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                "Resource bottleneck detected in Assembly Hall B. Redistributing workforce from Battery Line to stabilize output."
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Integration Module Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         <GlassCard className="bg-gradient-to-br from-primary/20 to-transparent border-primary/20 p-8 flex flex-col items-center text-center justify-center">
            <h3 className="text-2xl font-bold mb-4">Command Palette Ready</h3>
            <p className="text-muted-foreground mb-6">Access any module, search any component, or trigger actions with a few keystrokes.</p>
            <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-mono flex items-center gap-2">
              <span className="px-1.5 py-0.5 bg-white/10 rounded">Ctrl</span> + <span className="px-1.5 py-0.5 bg-white/10 rounded">K</span>
            </div>
         </GlassCard>
         <GlassCard className="p-8">
            <h3 className="text-xl font-bold mb-6">System Health</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/5 space-y-1">
                <span className="text-xs text-muted-foreground uppercase">API Latency</span>
                <p className="font-mono text-lg font-bold text-emerald-400">14ms</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 space-y-1">
                <span className="text-xs text-muted-foreground uppercase">Storage Use</span>
                <p className="font-mono text-lg font-bold text-primary">62%</p>
              </div>
            </div>
         </GlassCard>
      </div>
    </div>
  );
}

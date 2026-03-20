
"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { BarChart2, BrainCircuit, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";
import analyticsData from "@/data/analytics.json";

export default function AnalyticsPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8 max-w-7xl mx-auto"
    >
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Predictive Analytics</h1>
          <p className="text-muted-foreground">GenAI-powered industrial insights.</p>
        </div>
        <div className="flex gap-4">
          <div className="p-4 bg-primary/10 border border-primary/20 rounded-2xl flex flex-col items-end">
            <span className="text-[10px] text-primary uppercase font-bold">Forecast Accuracy</span>
            <span className="text-xl font-bold">98.2%</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "OEE Variance", value: "+4.2%", icon: TrendingUp, status: "Positive" },
          { label: "Lead Time", value: "14.5d", icon: BarChart2, status: "Neutral" },
          { label: "Defect Cost", value: "-$12k", icon: ArrowDownRight, status: "Positive" },
          { label: "Throughput", value: "+120/hr", icon: ArrowUpRight, status: "Positive" },
        ].map((stat, i) => (
          <GlassCard key={i}>
            <div className="flex justify-between items-center mb-2">
              <stat.icon className={`w-5 h-5 ${stat.status === 'Positive' ? 'text-emerald-500' : 'text-muted-foreground'}`} />
              <span className={`text-xs font-bold ${stat.status === 'Positive' ? 'text-emerald-400' : 'text-muted-foreground'}`}>
                {stat.value}
              </span>
            </div>
            <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
          </GlassCard>
        ))}
      </div>

      <GlassCard className="h-[400px]">
        <h3 className="text-lg font-bold mb-8">Yield vs. Downtime Trends</h3>
        <div className="h-full pb-8">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={analyticsData.trends}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#666'}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#666'}} />
              <Tooltip contentStyle={{backgroundColor: '#16141F', border: 'none', borderRadius: '12px'}} />
              <Line type="monotone" dataKey="yield" stroke="hsl(var(--primary))" strokeWidth={3} dot={{fill: 'hsl(var(--primary))', r: 4}} />
              <Line type="monotone" dataKey="downtime" stroke="hsl(var(--secondary))" strokeWidth={3} dot={{fill: 'hsl(var(--secondary))', r: 4}} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {analyticsData.aiInsights.map((insight, i) => (
          <GlassCard key={i} className="relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <BrainCircuit className="w-24 h-24 text-primary" />
            </div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-primary">AI Recommendation</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground relative z-10">
              "{insight}"
            </p>
            <button className="mt-6 text-xs font-bold text-primary flex items-center gap-1 hover:gap-2 transition-all">
              Execute Strategy <ArrowUpRight className="w-3 h-3" />
            </button>
          </GlassCard>
        ))}
      </div>
    </motion.div>
  );
}


"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Factory, Zap, Target, Package, ChevronRight } from "lucide-react";
import productionData from "@/data/production.json";

export default function ProductionPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 max-w-7xl mx-auto"
    >
      <header>
        <h1 className="text-3xl font-bold">Production Visibility</h1>
        <p className="text-muted-foreground">Real-time floor telemetry and output tracking.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard>
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-primary/20 text-primary">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Global Efficiency</p>
              <h3 className="text-2xl font-bold">88.4%</h3>
            </div>
          </div>
          <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-primary" style={{ width: '88.4%' }} />
          </div>
        </GlassCard>
        
        <GlassCard>
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-secondary/20 text-secondary">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">WIP Count</p>
              <h3 className="text-2xl font-bold">1,460</h3>
            </div>
          </div>
          <p className="text-xs text-emerald-400 flex items-center gap-1">
            <Target className="w-3 h-3" /> Within threshold
          </p>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-amber-500/20 text-amber-500">
              <Factory className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Active Lines</p>
              <h3 className="text-2xl font-bold">12 / 14</h3>
            </div>
          </div>
          <p className="text-xs text-rose-400">2 lines in maintenance</p>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="text-lg font-bold mb-6">Line Efficiency (%)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={productionData.efficiency}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#666'}} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{backgroundColor: '#16141F', border: '1px solid rgba(255,255,255,0.1)'}} />
                <Bar dataKey="value" radius={[4,4,0,0]} fill="hsl(var(--primary))">
                   {productionData.efficiency.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.value < 80 ? 'hsl(var(--destructive))' : 'hsl(var(--primary))'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-lg font-bold mb-6">WIP Status</h3>
          <div className="space-y-4">
            {productionData.wip.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                <div>
                  <p className="font-bold text-sm">{item.item}</p>
                  <p className="text-xs text-muted-foreground">{item.id} • {item.quantity} units</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {item.status}
                  </span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
}


"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { ShieldCheck, AlertCircle, CheckCircle2, FileText, Activity } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import qualityData from "@/data/quality.json";

const COLORS = ['#4F30E8', '#6792E4', '#F59E0B', '#EF4444'];

export default function QualityPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-8 max-w-7xl mx-auto"
    >
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold">Quality Intelligence</h1>
          <p className="text-muted-foreground">Audit readiness and defect management.</p>
        </div>
        <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-xl text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> 99.4% FPY
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2">
          <div className="flex items-center justify-between mb-8">
             <h3 className="text-lg font-bold flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" /> Active NCRs
             </h3>
             <button className="text-xs text-primary font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-hidden rounded-xl border border-white/10">
            <table className="w-full text-left">
              <thead className="bg-white/5 border-b border-white/10">
                <tr>
                  <th className="px-6 py-3 text-xs font-bold text-muted-foreground uppercase">ID</th>
                  <th className="px-6 py-3 text-xs font-bold text-muted-foreground uppercase">Description</th>
                  <th className="px-6 py-3 text-xs font-bold text-muted-foreground uppercase">Severity</th>
                  <th className="px-6 py-3 text-xs font-bold text-muted-foreground uppercase">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {qualityData.ncrs.map((ncr) => (
                  <tr key={ncr.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-4 text-sm font-mono text-primary">{ncr.id}</td>
                    <td className="px-6 py-4 text-sm">{ncr.description}</td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        ncr.severity === 'High' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' : 
                        ncr.severity === 'Medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                        'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      }`}>
                        {ncr.severity}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{ncr.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5 text-secondary" /> Defect Mix
          </h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={qualityData.defects}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {qualityData.defects.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{backgroundColor: '#16141F', border: 'none', borderRadius: '12px'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            {qualityData.defects.map((d, i) => (
              <div key={d.type} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{backgroundColor: COLORS[i]}} />
                <span className="text-[10px] text-muted-foreground uppercase font-bold">{d.type}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
      
      <GlassCard className="bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-center gap-6">
          <ShieldCheck className="w-12 h-12 text-primary" />
          <div>
            <h4 className="text-xl font-bold">Audit Mode: Enabled</h4>
            <p className="text-muted-foreground">All quality documents are locked and indexed for ISO 9001:2015 inspection.</p>
          </div>
          <button className="ml-auto px-6 py-2 bg-primary text-white rounded-xl font-bold text-sm">Download Report</button>
        </div>
      </GlassCard>
    </motion.div>
  );
}

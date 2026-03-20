
"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/glass-card";
import { Truck, Box, TrendingDown, MapPin, Search } from "lucide-react";
import supplyData from "@/data/supply.json";

export default function SupplyChainPage() {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8 max-w-7xl mx-auto"
    >
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Supply Chain Sync</h1>
          <p className="text-muted-foreground">Upstream logistics and inventory health.</p>
        </div>
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search parts..." 
            className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-primary w-64"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {supplyData.inventory.map((item, idx) => (
          <GlassCard key={item.part} className="flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <Box className="w-5 h-5 text-primary" />
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                item.status === 'Critical' ? 'bg-rose-500/10 text-rose-400' : 'bg-emerald-500/10 text-emerald-400'
              }`}>
                {item.status}
              </span>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">{item.part}</p>
              <h4 className="text-xl font-bold">{item.stock} <span className="text-sm font-normal text-muted-foreground">units</span></h4>
            </div>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Truck className="w-5 h-5 text-secondary" /> Active Shipments
          </h3>
          <div className="space-y-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm font-bold">Shipment #{1000 + s}</p>
                    <span className="text-[10px] text-muted-foreground font-mono">ETA: 14:00</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${30 * s}%` }}
                      className="h-full bg-secondary"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard>
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-amber-500" /> Supplier Performance
          </h3>
          <div className="space-y-4">
            {supplyData.suppliers.map((sup) => (
              <div key={sup.name} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-xs">
                    {sup.name.charAt(0)}
                  </div>
                  <span className="text-sm font-medium">{sup.name}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold">{sup.score}%</div>
                  <div className="text-[10px] text-muted-foreground uppercase">{sup.status}</div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
}

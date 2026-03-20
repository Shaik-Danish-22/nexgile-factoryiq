"use client";

import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/landing/hero";
import { ExpandingGallery } from "@/components/landing/expanding-gallery";
import { TestimonialWall } from "@/components/landing/testimonial-wall";
import { GlassCard } from "@/components/ui/glass-card";
import { motion } from "framer-motion";
import { Cpu, Globe, Zap, BarChart3, Shield, Package } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ExpandingGallery />
      
      {/* Features Grid Section */}
      <section className="py-24 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-headline font-bold mb-4">Industrial Operating System</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to run high-performance manufacturing, from prototyping to mass production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Production Visibility", desc: "End-to-end WIP tracking with real-time floor telemetry.", icon: Globe },
            { title: "Quality Intelligence", desc: "Automated NCR/CAPA workflows with integrated SPC charts.", icon: Shield },
            { title: "Supply Sync", desc: "Live supplier scorecards and intelligent inventory forecasting.", icon: Package },
            { title: "Advanced Analytics", desc: "Predictive OEE and yield optimization through GenAI.", icon: BarChart3 },
            { title: "Collaboration", desc: "Real-time communication for engineering and production teams.", icon: Zap },
            { title: "MES Integrations", desc: "Native connectors for SAP, Siemens, and custom ERP systems.", icon: Cpu },
          ].map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <GlassCard className="h-full border-white/5 hover:border-primary/20">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      <TestimonialWall />

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 blur-[120px] -z-10" />
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto glass-card rounded-[3rem] p-16 border-white/10">
            <h2 className="text-4xl md:text-6xl font-headline font-bold mb-8">Ready to Build the Future?</h2>
            <p className="text-xl text-muted-foreground mb-12">
              Join 500+ industrial leaders scaling their manufacturing with FactoryIQ.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="skeu-button bg-primary text-white px-10 py-4 rounded-2xl text-lg font-bold">
                Get Started Now
              </button>
              <button className="skeu-button bg-white/5 text-white px-10 py-4 rounded-2xl text-lg font-bold border border-white/10">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-white/5">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center text-[10px] font-bold">N</div>
            <span className="font-bold tracking-tighter">NEXTGILE</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
            <Link href="#" className="hover:text-white transition-colors">Security</Link>
            <Link href="#" className="hover:text-white transition-colors">Status</Link>
          </div>
          <p className="text-xs text-muted-foreground">© 2024 Nexgile Inc. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}

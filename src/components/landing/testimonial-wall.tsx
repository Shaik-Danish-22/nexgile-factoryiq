"use client";

import { TESTIMONIALS } from "@/lib/mock-data";
import { GlassCard } from "@/components/ui/glass-card";
import { motion } from "framer-motion";

const TestimonialCard = ({ name, role, content }: { name: string, role: string, content: string }) => (
  <GlassCard className="min-w-[400px] flex-shrink-0 mx-4" hoverEffect={true}>
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
          {name.charAt(0)}
        </div>
        <div>
          <h4 className="font-bold text-sm">{name}</h4>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
      </div>
      <p className="text-sm leading-relaxed italic text-white/80">"{content}"</p>
    </div>
  </GlassCard>
);

export const TestimonialWall = () => {
  return (
    <section className="py-24 bg-white/[0.02] border-y border-white/[0.05] overflow-hidden">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4">Trusted by Industrial Titans</h2>
        <p className="text-muted-foreground">Nexgile is the backbone of the world's most efficient factories.</p>
      </div>

      <div className="relative space-y-8">
        {/* Row 1: Left Scroll */}
        <div className="flex overflow-hidden group">
          <div className="flex animate-infinite-scroll group-hover:[animation-play-state:paused]">
            {[...TESTIMONIALS, ...TESTIMONIALS].map((t, idx) => (
              <TestimonialCard key={`${t.id}-${idx}`} {...t} />
            ))}
          </div>
        </div>

        {/* Row 2: Right Scroll */}
        <div className="flex overflow-hidden group">
          <div className="flex animate-infinite-scroll-reverse group-hover:[animation-play-state:paused]">
            {[...TESTIMONIALS, ...TESTIMONIALS].reverse().map((t, idx) => (
              <TestimonialCard key={`${t.id}-rev-${idx}`} {...t} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
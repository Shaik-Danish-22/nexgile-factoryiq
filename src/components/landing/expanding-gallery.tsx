"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";
import Image from "next/image";

export const ExpandingGallery = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [isLocked, setIsLocked] = useState(false);

  const galleryImages = PlaceHolderImages.filter(img => img.id.startsWith("gallery-"));

  return (
    <section className="py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto mb-12">
        <h2 className="text-4xl md:text-5xl font-headline font-bold mb-4">Precision Mastery</h2>
        <p className="text-muted-foreground text-lg max-w-2xl">
          Explore our state-of-the-art facilities through our interactive visual lens. 
          Hover to expand, click to focus.
        </p>
      </div>

      <div className="flex h-[600px] gap-4 w-full max-w-[1400px] mx-auto">
        {galleryImages.map((img, idx) => (
          <motion.div
            key={img.id}
            layout
            onHoverStart={() => !isLocked && setExpandedIndex(idx)}
            onHoverEnd={() => !isLocked && setExpandedIndex(null)}
            onClick={() => {
              setExpandedIndex(idx);
              setIsLocked(!isLocked || expandedIndex !== idx);
            }}
            initial={false}
            animate={{
              flex: expandedIndex === idx ? 4 : 1,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
            className={cn(
              "relative rounded-3xl overflow-hidden cursor-pointer group",
              expandedIndex === idx ? "shadow-2xl shadow-primary/20" : "grayscale opacity-60 hover:grayscale-0 hover:opacity-100"
            )}
          >
            <Image
              src={img.imageUrl}
              alt={img.description}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 1400px) 100vw, 1400px"
              data-ai-hint={img.imageHint}
            />
            
            <AnimatePresence>
              {expandedIndex === idx && (
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8"
                >
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <h3 className="text-2xl font-bold mb-2">{img.description}</h3>
                    <p className="text-white/70 text-sm max-w-md">
                      Nexgile's FactoryIQ leverages AI to optimize every aspect of {img.imageHint} with sub-millimeter precision.
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
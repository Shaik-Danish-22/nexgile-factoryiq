
"use client";

import { motion } from "framer-motion";
import { SkeuButton } from "@/components/ui/skeu-button";
import { AlertTriangle, Home } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full glass-card p-12 text-center space-y-8"
      >
        <div className="w-20 h-20 rounded-3xl bg-amber-500/10 flex items-center justify-center mx-auto text-amber-500">
          <AlertTriangle className="w-10 h-10" />
        </div>
        
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tighter">404: LOST IN TRANSIT</h1>
          <p className="text-muted-foreground">
            The module you are looking for does not exist in our global registry.
          </p>
        </div>

        <div className="pt-4">
          <Link href="/dashboard">
            <SkeuButton className="w-full">
              <Home className="w-5 h-5 mr-2" /> Return to Portal
            </SkeuButton>
          </Link>
        </div>
        
        <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
          ERR_CODE: COMPONENT_NOT_INITIALIZED
        </p>
      </motion.div>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, Menu, X, Command, User, LogOut } from "lucide-react";
import { SkeuButton } from "@/components/ui/skeu-button";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { AuthModal } from "@/components/auth/auth-modal";
import { useAuth } from "@/context/auth-context";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const { role, logout, isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 py-4",
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-white/10" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold group-hover:shadow-[0_0_20px_rgba(79,48,232,0.6)] transition-all">
              N
            </div>
            <span className="text-xl font-bold tracking-tighter">NEXTGILE</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {["Platforms", "Solutions", "Enterprise", "Pricing"].map((item) => (
              <Link key={item} href="#" className="text-sm font-medium text-white/60 hover:text-white transition-colors">
                {item}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <div className="relative group">
              <button className="p-2 rounded-full hover:bg-white/5 transition-colors flex items-center gap-2">
                <Search className="w-5 h-5 text-white/60" />
                <span className="text-xs text-white/40 border border-white/10 rounded px-1.5 py-0.5 flex items-center gap-1">
                  <Command className="w-2 h-2" /> K
                </span>
              </button>
            </div>
            <button className="p-2 rounded-full hover:bg-white/5 transition-colors relative">
              <Bell className="w-5 h-5 text-white/60" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_rgba(79,48,232,0.8)]" />
            </button>

            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Link href="/dashboard" className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
                  <User className="w-4 h-4 text-primary" />
                  <span className="text-xs font-bold uppercase tracking-widest">{role}</span>
                </Link>
                <button onClick={logout} className="p-2 text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors">
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <SkeuButton variant="primary" className="h-10 px-6 py-0" onClick={() => setIsAuthModalOpen(true)}>
                Launch Portal
              </SkeuButton>
            )}
          </div>

          {/* Mobile Toggle */}
          <button className="lg:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-background/95 backdrop-blur-2xl border-b border-white/10 overflow-hidden"
            >
              <div className="p-6 space-y-6">
                {["Platforms", "Solutions", "Enterprise", "Pricing"].map((item) => (
                  <Link key={item} href="#" className="block text-lg font-medium">
                    {item}
                  </Link>
                ))}
                {isAuthenticated ? (
                  <Link href="/dashboard">
                    <SkeuButton className="w-full">Dashboard ({role})</SkeuButton>
                  </Link>
                ) : (
                  <SkeuButton className="w-full" onClick={() => setIsAuthModalOpen(true)}>Launch Portal</SkeuButton>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </>
  );
};

"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, ReactNode } from "react";

interface SkeuButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}

export const SkeuButton = ({ children, className, variant = "primary", ...props }: SkeuButtonProps) => {
  const variants = {
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
    ghost: "bg-transparent text-foreground hover:bg-white/5",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "skeu-button inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
};
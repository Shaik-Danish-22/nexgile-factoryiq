"use client";

import { useEffect } from "react";
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { LayoutDashboard, Factory, ShieldCheck, Truck, Wrench, MessageSquare, BarChart2, Settings, LogOut, ChevronRight, User } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/auth-context";

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard", roles: ["Admin", "Production Manager", "Quality Engineer", "Supply Chain Manager", "Service Engineer"] },
  { icon: Factory, label: "Production", href: "/dashboard/production", roles: ["Admin", "Production Manager"] },
  { icon: ShieldCheck, label: "Quality", href: "/dashboard/quality", roles: ["Admin", "Quality Engineer"] },
  { icon: Truck, label: "Supply Chain", href: "/dashboard/supply", roles: ["Admin", "Supply Chain Manager"] },
  { icon: Wrench, label: "After-Sales", href: "/dashboard/service", roles: ["Admin", "Service Engineer"] },
  { icon: MessageSquare, label: "Collaboration", href: "/dashboard/collab", roles: ["Admin", "Production Manager", "Quality Engineer"] },
  { icon: BarChart2, label: "Analytics", href: "/dashboard/analytics", roles: ["Admin", "Production Manager"] },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { role, logout, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  const filteredNavItems = NAV_ITEMS.filter(item => item.roles.includes(role as string));

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-background w-full">
        <Sidebar className="border-r border-white/5 glass-card bg-transparent">
          <SidebarHeader className="p-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">N</div>
              <span className="text-xl font-bold tracking-tighter">FACTORYIQ</span>
            </Link>
            <div className="mt-4 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 flex items-center gap-2">
              <User className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground truncate">{role}</span>
            </div>
          </SidebarHeader>
          <SidebarContent className="p-4">
            <SidebarMenu>
              {filteredNavItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={pathname === item.href}
                    className={cn(
                      "h-12 px-4 rounded-xl transition-all duration-300",
                      pathname === item.href ? "bg-primary text-white shadow-lg shadow-primary/20" : "hover:bg-white/5 text-muted-foreground"
                    )}
                  >
                    <Link href={item.href} className="flex items-center gap-3">
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                      {pathname === item.href && <ChevronRight className="ml-auto w-4 h-4" />}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>

            <div className="mt-auto pt-8 border-t border-white/5 space-y-2">
              <SidebarMenuButton className="h-12 px-4 rounded-xl hover:bg-white/5 text-muted-foreground">
                <Settings className="w-5 h-5 mr-3" /> Settings
              </SidebarMenuButton>
              <SidebarMenuButton 
                onClick={logout}
                className="h-12 px-4 rounded-xl hover:bg-rose-500/10 text-rose-400 w-full text-left"
              >
                <LogOut className="w-5 h-5 mr-3" /> Logout
              </SidebarMenuButton>
            </div>
          </SidebarContent>
        </Sidebar>
        
        <main className="flex-1 p-8 overflow-y-auto no-scrollbar relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </SidebarProvider>
  );
}

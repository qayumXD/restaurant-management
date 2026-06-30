"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  UtensilsCrossed, 
  ListOrdered, 
  Users, 
  LineChart, 
  Settings, 
  MonitorSmartphone,
  ChefHat
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "POS Terminal", href: "/pos", icon: MonitorSmartphone },
  { name: "Orders", href: "/orders", icon: ListOrdered },
  { name: "Menu", href: "/menu", icon: UtensilsCrossed },
  { name: "Customers", href: "/customers", icon: Users },
  { name: "Reports", href: "/reports", icon: LineChart },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <aside className={cn("w-64 bg-sidebar border-r border-sidebar-border flex flex-col h-full sticky top-0", className)}>
      <div className="h-16 flex items-center px-6 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight">
          <ChefHat className="w-7 h-7" />
          <span>RestoOS</span>
        </Link>
      </div>
      
      <div className="flex-1 py-6 overflow-y-auto">
        <nav className="space-y-1 px-3">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== "/");
            
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active-indicator"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full"
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}
                <item.icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-primary font-bold">
            JS
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-foreground">John Smith</span>
            <span className="text-xs text-muted-foreground">Store Manager</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

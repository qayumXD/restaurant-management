"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface OrderFiltersProps {
  statuses: string[];
  selectedStatus: string;
  onStatusSelect: (status: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export function OrderFilters({ 
  statuses, 
  selectedStatus, 
  onStatusSelect, 
  searchQuery, 
  onSearchChange 
}: OrderFiltersProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 border-b border-border bg-white rounded-t-2xl">
      <div className="flex items-center gap-1 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
        {statuses.map(status => (
          <button
            key={status}
            onClick={() => onStatusSelect(status)}
            className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
              selectedStatus === status 
                ? "text-primary" 
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            }`}
          >
            {selectedStatus === status && (
              <motion.div
                layoutId="order-status-tab"
                className="absolute inset-0 bg-primary/10 rounded-full"
                initial={false}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{status}</span>
          </button>
        ))}
      </div>
      
      <div className="relative w-full md:w-[320px] shrink-0 group">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
        <Input 
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Search by order ID or customer..." 
          className="pl-9 rounded-xl bg-gray-50 border-transparent focus-visible:ring-primary/20 focus-visible:bg-white shadow-none transition-all"
        />
      </div>
    </div>
  );
}

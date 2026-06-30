"use client";

import { motion } from "framer-motion";
import { formatDistanceToNow } from "date-fns";
import { Mail, Phone, ShoppingBag, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Customer } from "@/lib/types";
import { formatCurrency } from "@/lib/utils/formatters";

interface CustomerCardProps {
  customer: Customer;
  onClick: (customer: Customer) => void;
}

const colors = [
  'bg-red-100 text-red-600', 
  'bg-blue-100 text-blue-600', 
  'bg-green-100 text-green-600', 
  'bg-purple-100 text-purple-600', 
  'bg-orange-100 text-orange-600'
];

export function CustomerCard({ customer, onClick }: CustomerCardProps) {
  const colorIndex = customer.name.charCodeAt(0) % colors.length;
  const avatarColor = colors[colorIndex];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -3, boxShadow: "0 12px 40px rgba(0,0,0,0.12)" }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col h-full cursor-pointer"
      onClick={() => onClick(customer)}
    >
      <div className="flex items-start gap-4 mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold shrink-0 ${avatarColor}`}>
          {customer.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground truncate text-lg leading-tight">{customer.name}</h3>
          <p className="text-sm text-muted-foreground truncate flex items-center gap-1.5 mt-0.5">
            <Mail className="w-3.5 h-3.5" />
            {customer.email}
          </p>
          {customer.phone && (
            <p className="text-sm text-muted-foreground truncate flex items-center gap-1.5 mt-0.5">
              <Phone className="w-3.5 h-3.5" />
              {customer.phone}
            </p>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-3 mt-auto pt-4 border-t border-gray-50">
        <div className="bg-gray-50/50 rounded-xl p-3">
          <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
            <ShoppingBag className="w-3.5 h-3.5" /> Orders
          </p>
          <p className="font-bold text-foreground text-lg">{customer.total_orders || 0}</p>
        </div>
        <div className="bg-gray-50/50 rounded-xl p-3">
          <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
            <DollarSign className="w-3.5 h-3.5" /> Spent
          </p>
          <p className="font-bold text-foreground text-lg">{formatCurrency(customer.total_spent || 0)}</p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
        <span>Last visit: {customer.last_visit ? formatDistanceToNow(new Date(customer.last_visit), { addSuffix: true }) : 'Never'}</span>
      </div>
    </motion.div>
  );
}

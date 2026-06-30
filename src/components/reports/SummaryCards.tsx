"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, DollarSign, Receipt, Users, MousePointerClick } from "lucide-react";
import { formatCurrency } from "@/lib/utils/formatters";

interface SummaryCardsProps {
  data: {
    revenue: number;
    revenueChange: number;
    orders: number;
    ordersChange: number;
    avgOrder: number;
    avgOrderChange: number;
    newCustomers: number;
    newCustomersChange: number;
  };
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

export function SummaryCards({ data }: SummaryCardsProps) {
  const cards = [
    {
      title: "Total Revenue",
      value: formatCurrency(data.revenue),
      change: data.revenueChange,
      icon: DollarSign,
      color: "text-emerald-600"
    },
    {
      title: "Total Orders",
      value: data.orders.toString(),
      change: data.ordersChange,
      icon: Receipt,
      color: "text-blue-600"
    },
    {
      title: "Avg Order Value",
      value: formatCurrency(data.avgOrder),
      change: data.avgOrderChange,
      icon: MousePointerClick,
      color: "text-purple-600"
    },
    {
      title: "New Customers",
      value: data.newCustomers.toString(),
      change: data.newCustomersChange,
      icon: Users,
      color: "text-orange-600"
    }
  ];

  return (
    <motion.div 
      variants={containerVariants} 
      initial="hidden" 
      animate="show" 
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    >
      {cards.map((card, index) => (
        <motion.div 
          key={index} 
          variants={itemVariants}
          whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(0,0,0,0.08)" }}
          className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white to-orange-50/20 pointer-events-none" />
          
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">{card.title}</span>
              <div className={`p-2 rounded-xl bg-gray-50 ${card.color}`}>
                <card.icon className="w-4 h-4" />
              </div>
            </div>
            
            <h3 className="text-2xl font-bold text-foreground mb-2">{card.value}</h3>
            
            <div className="mt-auto flex items-center gap-1.5">
              <span className={`flex items-center text-xs font-medium ${card.change >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {card.change >= 0 ? <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> : <TrendingDown className="w-3.5 h-3.5 mr-0.5" />}
                {Math.abs(card.change)}%
              </span>
              <span className="text-xs text-muted-foreground">vs previous period</span>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCurrency } from "@/lib/utils/formatters";

interface TopItem {
  id: string;
  name: string;
  category: string;
  orders: number;
  revenue: number;
  rating: number;
}

interface TopItemsTableProps {
  items: TopItem[];
}

const tableVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

export function TopItemsTable({ items }: TopItemsTableProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm col-span-1 lg:col-span-3 overflow-hidden"
    >
      <div className="p-6 border-b border-gray-50">
        <h3 className="text-lg font-bold text-foreground">Top Performing Items</h3>
        <p className="text-sm text-muted-foreground mt-1">Highest revenue generating menu items</p>
      </div>
      
      <Table>
        <TableHeader className="bg-gray-50/50">
          <TableRow className="border-gray-100 hover:bg-transparent">
            <TableHead className="w-[80px] font-semibold text-xs uppercase tracking-wider text-center">Rank</TableHead>
            <TableHead className="font-semibold text-xs uppercase tracking-wider">Item</TableHead>
            <TableHead className="font-semibold text-xs uppercase tracking-wider">Category</TableHead>
            <TableHead className="font-semibold text-xs uppercase tracking-wider text-right">Orders</TableHead>
            <TableHead className="font-semibold text-xs uppercase tracking-wider text-right">Revenue</TableHead>
            <TableHead className="font-semibold text-xs uppercase tracking-wider text-right">Rating</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="overflow-hidden">
          {items.map((item, i) => {
            let rankColor = "border-transparent";
            let rankBg = "bg-gray-100 text-gray-600";
            if (i === 0) { rankColor = "border-l-4 border-l-yellow-400"; rankBg = "bg-yellow-100 text-yellow-700"; }
            else if (i === 1) { rankColor = "border-l-4 border-l-gray-300"; rankBg = "bg-gray-200 text-gray-700"; }
            else if (i === 2) { rankColor = "border-l-4 border-l-amber-600"; rankBg = "bg-amber-100 text-amber-700"; }
            
            return (
              <motion.tr 
                key={item.id} 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.05 }}
                whileHover={{ backgroundColor: "#fafafa", x: 2 }}
                className={`transition-colors border-b border-gray-50 last:border-0 ${rankColor}`}
              >
                <TableCell className="text-center">
                  <div className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${rankBg}`}>
                    {i + 1}
                  </div>
                </TableCell>
                <TableCell className="font-medium text-foreground">{item.name}</TableCell>
                <TableCell>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-muted/50 text-muted-foreground">
                    {item.category}
                  </span>
                </TableCell>
                <TableCell className="text-right font-medium">{item.orders}</TableCell>
                <TableCell className="text-right text-emerald-600 font-medium">{formatCurrency(item.revenue)}</TableCell>
                <TableCell className="text-right">
                  <div className="inline-flex items-center gap-1 font-medium">
                    {item.rating.toFixed(1)}
                    <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  </div>
                </TableCell>
              </motion.tr>
            );
          })}
        </TableBody>
      </Table>
    </motion.div>
  );
}

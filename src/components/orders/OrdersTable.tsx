"use client";

import { motion } from "framer-motion";
import { format } from "date-fns";
import { Receipt } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { EmptyState } from "@/components/shared/EmptyState";
import { Order } from "@/lib/types";
import { formatCurrency, formatTime } from "@/lib/utils/formatters";

interface OrdersTableProps {
  orders: Order[];
  onRowClick: (order: Order) => void;
  searchQuery?: string;
  selectedStatus?: string;
}

const tableVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.04 } }
};

const rowVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0 }
};

export function OrdersTable({ orders, onRowClick, searchQuery, selectedStatus }: OrdersTableProps) {
  if (orders.length === 0) {
    return (
      <EmptyState 
        icon={Receipt}
        title="No orders found"
        description={searchQuery || (selectedStatus && selectedStatus !== 'All') 
          ? "No orders match your current filters." 
          : "There are no orders to display yet."}
      />
    );
  }

  return (
    <div className="rounded-b-2xl border-x border-b border-border bg-white overflow-hidden shadow-sm">
      <Table>
        <TableHeader className="bg-gray-50/80">
          <TableRow>
            <TableHead className="font-semibold text-xs uppercase tracking-wider">Order ID</TableHead>
            <TableHead className="font-semibold text-xs uppercase tracking-wider">Customer</TableHead>
            <TableHead className="font-semibold text-xs uppercase tracking-wider">Type / Table</TableHead>
            <TableHead className="font-semibold text-xs uppercase tracking-wider">Status</TableHead>
            <TableHead className="font-semibold text-xs uppercase tracking-wider text-right">Amount</TableHead>
            <TableHead className="font-semibold text-xs uppercase tracking-wider text-right">Time</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody className="overflow-hidden">
          {orders.map((order, i) => (
            <motion.tr 
              key={order.id} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ backgroundColor: "#fafafa", x: 2 }}
              onClick={() => onRowClick(order)}
              className="cursor-pointer transition-colors group border-b"
            >
              <TableCell className="font-medium text-primary">{order.id}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold shrink-0">
                    {order.customer_name.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-medium">{order.customer_name}</span>
                </div>
              </TableCell>
              <TableCell>
                <div className="text-sm">
                  {order.order_type}
                  {order.table && <span className="text-muted-foreground ml-1">(T{order.table.table_number})</span>}
                </div>
                <div className="text-xs text-muted-foreground">{order.items.length} items</div>
              </TableCell>
              <TableCell>
                <StatusBadge status={order.status} />
              </TableCell>
              <TableCell className="text-right font-medium">
                {formatCurrency(order.total)}
              </TableCell>
              <TableCell className="text-right text-muted-foreground whitespace-nowrap text-sm">
                {formatTime(order.created_at)}
              </TableCell>
            </motion.tr>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import { format } from "date-fns";
import { Printer, X, Clock, User, Utensils, Loader2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { Order, OrderStatus } from "@/lib/types";
import { formatCurrency, formatTime } from "@/lib/utils/formatters";

interface OrderDetailSheetProps {
  order: Order | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdateStatus: (id: string, status: OrderStatus) => Promise<void>;
}

const statusOptions: OrderStatus[] = ['Pending', 'Preparing', 'Ready', 'Completed', 'Cancelled'];

export function OrderDetailSheet({ order, open, onOpenChange, onUpdateStatus }: OrderDetailSheetProps) {
  const [isUpdating, setIsUpdating] = useState(false);

  if (!order) return null;

  const handleStatusChange = async (newStatus: OrderStatus) => {
    setIsUpdating(true);
    try {
      await onUpdateStatus(order.id, newStatus);
    } finally {
      setIsUpdating(false);
    }
  };

  const handlePrint = () => {
    console.log(`Printing receipt for Order ${order.id}...`);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md p-0 flex flex-col h-full bg-gray-50 border-l border-gray-100">
        <SheetHeader className="p-6 pb-4 bg-white border-b border-gray-100">
          <div className="flex items-start justify-between">
            <div>
              <SheetTitle className="text-xl font-bold flex items-center gap-2">
                Order {order.id}
              </SheetTitle>
              <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                <Clock className="w-3.5 h-3.5" />
                {format(new Date(order.created_at), 'MMM d, yyyy')} at {formatTime(order.created_at)}
              </div>
            </div>
            <StatusBadge status={order.status} />
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <section className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Customer Info</h4>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold">
                  {order.customer_name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-medium text-foreground">{order.customer_name}</p>
                  <p className="text-sm text-muted-foreground">{order.order_type}</p>
                </div>
              </div>
              {order.table && (
                <div className="text-right">
                  <p className="text-xs text-muted-foreground uppercase">Table</p>
                  <p className="font-bold text-lg">{order.table.table_number}</p>
                </div>
              )}
            </div>
          </section>

          <section className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">Order Items</h4>
            <div className="space-y-4">
              {order.items.map((item, idx) => (
                <div key={`${item.menu_item_id}-${idx}`} className="flex gap-3">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted shrink-0">
                    {item.menu_item?.image_url ? (
                      <Image 
                        src={item.menu_item.image_url} 
                        alt={item.menu_item.name} 
                        fill 
                        className="object-cover" 
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center"><Utensils className="w-5 h-5 text-muted-foreground opacity-50" /></div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm line-clamp-1">{item.menu_item?.name || 'Unknown Item'}</p>
                    <p className="text-xs text-muted-foreground">{formatCurrency(item.unit_price)} × {item.quantity}</p>
                  </div>
                  <div className="text-right font-medium text-sm">
                    {formatCurrency(item.subtotal)}
                  </div>
                </div>
              ))}
            </div>
            
            <Separator className="my-4 bg-gray-100" />
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>{formatCurrency(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Tax</span>
                <span>{formatCurrency(order.tax)}</span>
              </div>
              <div className="flex justify-between font-bold text-base mt-2 pt-2 border-t border-gray-100">
                <span>Total</span>
                <span>{formatCurrency(order.total)}</span>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Update Status</h4>
            <div className="grid grid-cols-2 gap-2">
              {statusOptions.map(status => (
                <Button 
                  key={status}
                  variant={order.status === status ? "default" : "outline"}
                  className={`justify-start ${order.status === status ? 'shadow-md' : 'bg-white'}`}
                  disabled={isUpdating || order.status === status}
                  onClick={() => handleStatusChange(status)}
                >
                  {isUpdating && order.status !== status ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                  {status}
                </Button>
              ))}
            </div>
          </section>
        </div>

        <div className="p-4 bg-white border-t border-gray-100 flex gap-3 mt-auto">
          <Button variant="outline" className="flex-1 rounded-xl" onClick={handlePrint}>
            <Printer className="w-4 h-4 mr-2" />
            Print Receipt
          </Button>
          <Button variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50 rounded-xl" onClick={() => handleStatusChange('Cancelled')} disabled={isUpdating || order.status === 'Cancelled'}>
            Cancel Order
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

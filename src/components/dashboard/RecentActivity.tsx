"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDistanceToNow } from "date-fns";
import { Order } from "@/lib/types";
import { mockOrders } from "@/lib/mock-data";
import Image from "next/image";

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Completed': return 'bg-emerald-500';
    case 'Preparing': return 'bg-blue-500';
    case 'Pending': return 'bg-amber-500';
    case 'Cancelled': return 'bg-red-500';
    default: return 'bg-gray-500';
  }
};

interface RecentActivityProps {
  orders: Order[];
}

export function RecentActivity({ orders }: RecentActivityProps) {
  return (
    <Card className="rounded-2xl border-none shadow-sm h-full">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {orders.slice(0, 5).map((order) => {
            const firstItem = order.items[0]?.menu_item;
            
            return (
              <div key={order.id} className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                  {firstItem && (
                    <Image 
                      src={firstItem.image_url} 
                      alt={firstItem.name}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {order.customer_name} • {order.order_type}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {order.id} • {new Date(order.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border bg-muted/20 text-xs font-medium text-muted-foreground">
                    <span className={`w-1.5 h-1.5 rounded-full ${getStatusColor(order.status)}`} />
                    {order.status}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

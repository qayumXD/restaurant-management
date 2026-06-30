"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockMenuItems } from "@/lib/mock-data";
import { MenuItem } from "@/lib/types";
import Image from "next/image";

interface TopDishesProps {
  dishes: (MenuItem & { orderCount: number })[];
}

export function TopDishes({ dishes }: TopDishesProps) {
  return (
    <Card className="rounded-2xl border-none shadow-sm h-full">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Top Dishes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {dishes.slice(0, 5).map((dish, index) => (
            <div key={dish.id} className="flex items-center gap-4">
              <div className="w-6 text-center font-bold text-muted-foreground">
                #{index + 1}
              </div>
              <div className="relative w-12 h-12 rounded-lg overflow-hidden shrink-0">
                <Image 
                  src={dish.image_url} 
                  alt={dish.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {dish.name}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {dish.category}
                </p>
              </div>
              <div className="text-sm font-semibold text-foreground">
                {dish.orderCount} orders
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

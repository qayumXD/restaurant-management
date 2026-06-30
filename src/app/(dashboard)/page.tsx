"use client";

import { AnimatedPage } from "@/components/shared/AnimatedPage";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { TopDishes } from "@/components/dashboard/TopDishes";
import { DollarSign, ShoppingBag, Users, Utensils } from "lucide-react";
import { calculateStats, mockOrders, mockMenuItems } from "@/lib/mock-data";

export default function DashboardPage() {
  const stats = calculateStats();
  
  // Calculate mock top dishes
  const topDishes = mockMenuItems.map((item, i) => ({
    ...item,
    orderCount: 120 - (i * 12) // Mock descending order counts
  })).sort((a, b) => b.orderCount - a.orderCount);

  return (
    <AnimatedPage className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard Overview</h1>
        <p className="text-muted-foreground">Here's what's happening at your restaurant today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard 
          title="Today's Sales" 
          value={stats.revenue} 
          icon={DollarSign} 
          trend={12.5} 
          isCurrency 
        />
        <StatsCard 
          title="Total Orders" 
          value={stats.ordersCount} 
          icon={ShoppingBag} 
          trend={8.2} 
        />
        <StatsCard 
          title="Active Tables" 
          value={stats.activeTables} 
          icon={Utensils} 
          isFraction
          total={stats.totalTables}
        />
        <StatsCard 
          title="Total Customers" 
          value={stats.customersCount} 
          icon={Users} 
          trend={-2.4}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <RevenueChart />
        <div className="col-span-1">
          <TopDishes dishes={topDishes} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-1 lg:col-span-2">
          <RecentActivity orders={mockOrders} />
        </div>
      </div>
    </AnimatedPage>
  );
}

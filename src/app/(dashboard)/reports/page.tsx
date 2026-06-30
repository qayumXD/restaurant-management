"use client";

import { useState } from "react";
import { PageWrapper } from "@/components/shared/PageWrapper";
import { SummaryCards } from "@/components/reports/SummaryCards";
import { RevenueChart } from "@/components/reports/RevenueChart";
import { CategoryBreakdown } from "@/components/reports/CategoryBreakdown";
import { TopItemsTable } from "@/components/reports/TopItemsTable";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type TimePeriod = 'Today' | 'This Week' | 'This Month' | 'This Year';

// Mock data generation based on period
const getMockData = (period: TimePeriod) => {
  let multiplier = 1;
  if (period === 'This Week') multiplier = 7;
  if (period === 'This Month') multiplier = 30;
  if (period === 'This Year') multiplier = 365;

  return {
    summary: {
      revenue: 4250 * multiplier,
      revenueChange: period === 'Today' ? 12.5 : 8.4,
      orders: 142 * multiplier,
      ordersChange: period === 'Today' ? 5.2 : -2.1,
      avgOrder: 29.93,
      avgOrderChange: 2.1,
      newCustomers: 18 * multiplier,
      newCustomersChange: 14.5
    },
    revenueData: Array.from({ length: period === 'Today' ? 12 : 7 }).map((_, i) => ({
      time: period === 'Today' ? `${10 + i}:00` : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
      revenue: Math.floor(Math.random() * 500 * multiplier) + 200 * multiplier,
      orders: Math.floor(Math.random() * 20 * multiplier) + 10 * multiplier,
    })),
    categoryData: [
      { name: 'Main Course', value: 45 * multiplier, color: '#f97316' },
      { name: 'Appetizers', value: 25 * multiplier, color: '#3b82f6' },
      { name: 'Drinks', value: 20 * multiplier, color: '#10b981' },
      { name: 'Desserts', value: 10 * multiplier, color: '#8b5cf6' },
    ],
    topItems: [
      { id: '1', name: 'Wagyu Beef Burger', category: 'Main Course', orders: 45 * multiplier, revenue: 1260 * multiplier, rating: 4.9 },
      { id: '2', name: 'Truffle Mushroom Risotto', category: 'Main Course', orders: 38 * multiplier, revenue: 931 * multiplier, rating: 4.8 },
      { id: '3', name: 'Spicy Tuna Tartare', category: 'Appetizers', orders: 42 * multiplier, revenue: 756 * multiplier, rating: 4.7 },
      { id: '4', name: 'Artisan Iced Latte', category: 'Drinks', orders: 85 * multiplier, revenue: 552 * multiplier, rating: 4.9 },
      { id: '5', name: 'Matcha Mille Crepe', category: 'Desserts', orders: 30 * multiplier, revenue: 360 * multiplier, rating: 4.6 },
    ]
  };
};

export default function ReportsPage() {
  const [period, setPeriod] = useState<TimePeriod>('Today');
  
  const data = getMockData(period);

  return (
    <PageWrapper>
      <div className="space-y-6 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Reports & Analytics</h1>
            <p className="text-muted-foreground text-sm mt-1">Track your restaurant's performance and sales trends.</p>
          </div>
          <div className="w-[180px]">
            <Select value={period} onValueChange={(v) => setPeriod(v as TimePeriod)}>
              <SelectTrigger className="rounded-xl border-gray-200 bg-white">
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Today">Today</SelectItem>
                <SelectItem value="This Week">This Week</SelectItem>
                <SelectItem value="This Month">This Month</SelectItem>
                <SelectItem value="This Year">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <SummaryCards data={data.summary} />
        
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <RevenueChart data={data.revenueData} />
          <CategoryBreakdown data={data.categoryData} />
        </div>

        <TopItemsTable items={data.topItems} />
      </div>
    </PageWrapper>
  );
}

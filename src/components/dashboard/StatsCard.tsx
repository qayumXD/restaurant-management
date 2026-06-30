"use client";

import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { CountUp } from "@/components/shared/CountUp";

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  trend?: number; // positive or negative percentage
  isCurrency?: boolean;
  suffix?: string;
  isFraction?: boolean;
  total?: number;
}

export function StatsCard({ 
  title, 
  value, 
  icon: Icon, 
  trend, 
  isCurrency, 
  suffix = "",
  isFraction,
  total
}: StatsCardProps) {
  
  const formatValue = (val: number) => {
    let formatted = val.toFixed(0);
    if (isCurrency) {
      formatted = `$${val.toFixed(2)}`;
    }
    if (isFraction && total) {
      formatted = `${val.toFixed(0)}/${total}`;
    }
    return `${formatted}${suffix}`;
  };

  return (
    <Card className="rounded-2xl border-none shadow-sm hover:shadow-md transition-shadow duration-300">
      <CardContent className="p-6 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1 space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-bold tracking-tight text-foreground tabular-nums">
              <CountUp value={value} formatValue={formatValue} />
            </div>
            {trend !== undefined && (
              <div className="flex items-center gap-1.5 text-xs font-medium">
                {trend >= 0 ? (
                  <TrendingUp className="w-3.5 h-3.5 text-muted-foreground" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5 text-muted-foreground" />
                )}
                <span className="text-muted-foreground">
                  {trend >= 0 ? "+" : ""}{trend}%
                </span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Bell, MessageSquare, AlertTriangle, TrendingUp } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export function NotificationSettings() {
  const [settings, setSettings] = useState({
    newOrders: true,
    lowInventory: false,
    customerReviews: true,
    dailySummary: true
  });
  
  const [savingField, setSavingField] = useState<string | null>(null);

  const handleToggle = async (key: keyof typeof settings, checked: boolean) => {
    setSavingField(key);
    try {
      // Simulate API save
      await new Promise(resolve => setTimeout(resolve, 500));
      setSettings(prev => ({ ...prev, [key]: checked }));
      toast.success("Notification setting updated");
    } catch (error) {
      toast.error("Failed to update setting");
    } finally {
      setSavingField(null);
    }
  };

  const notificationOptions = [
    {
      id: "newOrders" as const,
      title: "New Order Alerts",
      description: "Receive push notifications for incoming orders",
      icon: Bell
    },
    {
      id: "lowInventory" as const,
      title: "Low Inventory Alerts",
      description: "Get notified when stock levels fall below threshold",
      icon: AlertTriangle
    },
    {
      id: "customerReviews" as const,
      title: "Customer Reviews",
      description: "Alert me when a customer leaves a new review",
      icon: MessageSquare
    },
    {
      id: "dailySummary" as const,
      title: "Daily Sales Summary",
      description: "Send a summary email at the end of each day",
      icon: TrendingUp
    }
  ];

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="space-y-4">
        {notificationOptions.map((option) => (
          <div 
            key={option.id} 
            className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 shadow-sm"
          >
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-gray-50 text-muted-foreground mt-0.5">
                <option.icon className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <Label className="text-base font-medium">{option.title}</Label>
                <p className="text-sm text-muted-foreground">{option.description}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {savingField === option.id && <Loader2 className="w-4 h-4 text-muted-foreground animate-spin" />}
              <Switch 
                checked={settings[option.id]} 
                onCheckedChange={(c) => handleToggle(option.id, c)}
                disabled={savingField === option.id}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

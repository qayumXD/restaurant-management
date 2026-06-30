"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function TaxSettings() {
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    tax_rate: 10,
    service_charge: 0,
    currency: "USD",
    enable_discounts: true,
    default_discount: 15
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      toast.success("Tax & Pricing settings saved");
    } catch (error) {
      toast.error("Failed to save settings");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="tax_rate">Tax Rate (%)</Label>
          <Input 
            id="tax_rate"
            type="number"
            step="0.1"
            min="0"
            value={formData.tax_rate}
            onChange={e => setFormData({ ...formData, tax_rate: parseFloat(e.target.value) || 0 })}
            className="focus-visible:ring-primary/20"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="service_charge">Service Charge (%)</Label>
          <Input 
            id="service_charge"
            type="number"
            step="0.1"
            min="0"
            value={formData.service_charge}
            onChange={e => setFormData({ ...formData, service_charge: parseFloat(e.target.value) || 0 })}
            className="focus-visible:ring-primary/20"
          />
        </div>

        <div className="space-y-2">
          <Label>Currency</Label>
          <Select 
            value={formData.currency} 
            onValueChange={v => setFormData({ ...formData, currency: v as string })}
          >
            <SelectTrigger className="focus:ring-primary/20">
              <SelectValue placeholder="Select currency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="USD">USD ($)</SelectItem>
              <SelectItem value="EUR">EUR (€)</SelectItem>
              <SelectItem value="GBP">GBP (£)</SelectItem>
              <SelectItem value="PKR">PKR (Rs)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="pt-6 border-t border-gray-100">
        <h4 className="font-semibold text-foreground mb-4">Discount Settings</h4>
        
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl border border-gray-100">
            <div className="space-y-0.5">
              <Label>Enable Discounts</Label>
              <p className="text-xs text-muted-foreground">Allow staff to apply discounts to orders</p>
            </div>
            <Switch 
              checked={formData.enable_discounts} 
              onCheckedChange={c => setFormData({ ...formData, enable_discounts: c })}
            />
          </div>

          <div className={`transition-opacity ${!formData.enable_discounts ? 'opacity-50 pointer-events-none' : ''}`}>
            <Label htmlFor="default_discount">Default Discount (%)</Label>
            <Input 
              id="default_discount"
              type="number"
              min="0"
              max="100"
              value={formData.default_discount}
              onChange={e => setFormData({ ...formData, default_discount: parseInt(e.target.value) || 0 })}
              className="max-w-[200px] mt-2 focus-visible:ring-primary/20"
            />
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-gray-100 flex justify-end">
        <Button type="submit" disabled={isSaving} className="rounded-xl min-w-[120px]">
          {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
          Save Settings
        </Button>
      </div>
    </form>
  );
}

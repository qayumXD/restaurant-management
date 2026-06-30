"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Loader2, Store, ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function RestaurantProfileForm() {
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: "Terminal 1",
    description: "Modern POS and restaurant management system.",
    phone: "+1 555-0123",
    email: "contact@terminal1.com",
    address: "123 Culinary Ave, Food City, FC 90210",
    logo_url: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80"
  });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      toast.success("Restaurant profile updated successfully");
    } catch (error) {
      toast.error("Failed to update profile");
    } finally {
      setIsSaving(false);
    }
  };

  const isImageValid = formData.logo_url && formData.logo_url.startsWith('http');

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Restaurant Name</Label>
              <Input 
                id="name"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="focus-visible:ring-primary/20"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input 
                id="phone"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className="focus-visible:ring-primary/20"
                required
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Business Email</Label>
            <Input 
              id="email"
              type="email"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              className="focus-visible:ring-primary/20"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea 
              id="description"
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              className="resize-none min-h-[80px] focus-visible:ring-primary/20"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input 
              id="address"
              value={formData.address}
              onChange={e => setFormData({ ...formData, address: e.target.value })}
              className="focus-visible:ring-primary/20"
              required
            />
          </div>
        </div>
        
        <div className="w-full md:w-64 space-y-4 shrink-0">
          <Label>Logo Image</Label>
          <div className="w-full aspect-square rounded-2xl border border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center overflow-hidden relative group">
            {isImageValid ? (
              <>
                <Image src={formData.logo_url} alt="Logo" fill className="object-cover" sizes="256px" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-sm font-medium">Change Logo</span>
                </div>
              </>
            ) : (
              <>
                <Store className="w-10 h-10 text-muted-foreground opacity-30 mb-2" />
                <span className="text-sm text-muted-foreground">Upload Logo</span>
              </>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="logo_url" className="text-xs text-muted-foreground">Image URL (fallback)</Label>
            <Input 
              id="logo_url"
              type="url"
              value={formData.logo_url}
              onChange={e => setFormData({ ...formData, logo_url: e.target.value })}
              className="h-8 text-sm focus-visible:ring-primary/20"
            />
          </div>
        </div>
      </div>

      <div className="pt-6 border-t border-gray-100 flex justify-end">
        <Button type="submit" disabled={isSaving} className="rounded-xl min-w-[120px]">
          {isSaving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
          Save Profile
        </Button>
      </div>
    </form>
  );
}

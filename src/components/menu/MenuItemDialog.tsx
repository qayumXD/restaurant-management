"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Loader2, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MenuItem } from "@/lib/types";
import { mockCategories } from "@/lib/mock-data";

interface MenuItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item?: MenuItem | null;
  onSave: (data: Partial<MenuItem>) => Promise<void>;
}

export function MenuItemDialog({ open, onOpenChange, item, onSave }: MenuItemDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<Partial<MenuItem>>({
    name: "",
    category: "",
    price: 0,
    description: "",
    image_url: "",
    is_available: true
  });

  const isEditMode = !!item;
  const categories = mockCategories.filter(c => c !== "All");

  useEffect(() => {
    if (open) {
      if (item) {
        setFormData(item);
      } else {
        setFormData({
          name: "",
          category: "",
          price: 0,
          description: "",
          image_url: "",
          is_available: true
        });
      }
    }
  }, [open, item]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSave(formData);
      onOpenChange(false);
    } catch (error) {
      // Error is handled in the parent with Sonner
    } finally {
      setIsSubmitting(false);
    }
  };

  const isImageValid = formData.image_url && formData.image_url.startsWith('http');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] gap-0 p-0 overflow-hidden rounded-2xl">
        <DialogHeader className="p-6 pb-4 border-b border-gray-100 bg-gray-50/50">
          <DialogTitle className="text-xl font-bold">
            {isEditMode ? "Edit Menu Item" : "Add New Item"}
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row h-full max-h-[80vh] overflow-y-auto">
          <div className="flex-1 p-6 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Item Name <span className="text-red-500">*</span></Label>
              <Input 
                id="name" 
                value={formData.name || ''} 
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Truffle Fries" 
                required 
                minLength={2} 
                maxLength={60}
                className="focus-visible:ring-primary/20 transition-shadow"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category">Category <span className="text-red-500">*</span></Label>
                <Select 
                  value={formData.category || ''} 
                  onValueChange={(val) => setFormData({ ...formData, category: val as string })}
                  required
                >
                  <SelectTrigger className="focus:ring-primary/20">
                    <SelectValue placeholder="Select one" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(c => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="price">Price ($) <span className="text-red-500">*</span></Label>
                <Input 
                  id="price" 
                  type="number" 
                  step="0.01" 
                  min="0"
                  value={formData.price || ''} 
                  onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                  required 
                  className="focus-visible:ring-primary/20"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="description">Description</Label>
                <span className="text-xs text-muted-foreground">{formData.description?.length || 0}/200</span>
              </div>
              <Textarea 
                id="description" 
                value={formData.description || ''} 
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Briefly describe the item..." 
                maxLength={200}
                className="resize-none h-20 focus-visible:ring-primary/20"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="image">Image URL <span className="text-red-500">*</span></Label>
              <Input 
                id="image" 
                type="url"
                value={formData.image_url || ''} 
                onChange={e => setFormData({ ...formData, image_url: e.target.value })}
                placeholder="https://..." 
                required 
                className="focus-visible:ring-primary/20"
              />
            </div>

            <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl border border-gray-100">
              <div className="space-y-0.5">
                <Label>Availability</Label>
                <p className="text-xs text-muted-foreground">Customers can order this item</p>
              </div>
              <Switch 
                checked={formData.is_available ?? true} 
                onCheckedChange={c => setFormData({ ...formData, is_available: c })}
              />
            </div>
          </div>
          
          <div className="w-full md:w-48 bg-gray-50/50 border-l border-gray-100 p-6 flex flex-col items-center justify-start shrink-0">
            <Label className="w-full text-left mb-3">Live Preview</Label>
            <div className="w-full aspect-square rounded-xl border border-dashed border-gray-300 bg-white flex items-center justify-center overflow-hidden relative shadow-sm">
              {isImageValid ? (
                <Image 
                  src={formData.image_url!} 
                  alt="Preview" 
                  fill 
                  className="object-cover" 
                  sizes="160px"
                />
              ) : (
                <div className="flex flex-col items-center text-muted-foreground">
                  <ImageIcon className="w-8 h-8 opacity-20 mb-2" />
                  <span className="text-xs opacity-50">No Image</span>
                </div>
              )}
            </div>
          </div>
          
          <DialogFooter className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 flex sm:justify-end gap-2 px-6">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isSubmitting} className="rounded-xl">
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="rounded-xl min-w-[100px]">
              {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save Item'}
            </Button>
          </DialogFooter>
        </form>
        {/* Spacer for absolute footer */}
        <div className="h-[72px]" />
      </DialogContent>
    </Dialog>
  );
}

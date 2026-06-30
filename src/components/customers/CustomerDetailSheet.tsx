"use client";

import { useState, useEffect } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Mail, Phone, Calendar, Save, Loader2 } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Customer } from "@/lib/types";
import { formatCurrency } from "@/lib/utils/formatters";
import { api } from "@/lib/api";

interface CustomerDetailSheetProps {
  customer: Customer | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdateNotes: (id: string, notes: string) => void;
}

const colors = [
  'bg-red-100 text-red-600', 
  'bg-blue-100 text-blue-600', 
  'bg-green-100 text-green-600', 
  'bg-purple-100 text-purple-600', 
  'bg-orange-100 text-orange-600'
];

export function CustomerDetailSheet({ customer, open, onOpenChange, onUpdateNotes }: CustomerDetailSheetProps) {
  const [notes, setNotes] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (customer) {
      setNotes(customer.notes || "");
    }
  }, [customer]);

  if (!customer) return null;

  const colorIndex = customer.name.charCodeAt(0) % colors.length;
  const avatarColor = colors[colorIndex];

  const handleSaveNotes = async () => {
    if (!customer) return;
    setIsSaving(true);
    try {
      await api.customers.updateNotes(customer.id, notes);
      onUpdateNotes(customer.id, notes);
      toast.success("Notes saved");
    } catch (error) {
      toast.error("Failed to save notes");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md p-0 flex flex-col h-full bg-gray-50 border-l border-gray-100">
        <SheetHeader className="p-8 pb-6 bg-white border-b border-gray-100 flex flex-col items-center text-center">
          <div className={`w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold mb-4 shadow-sm ${avatarColor}`}>
            {customer.name.charAt(0).toUpperCase()}
          </div>
          <h2 className="text-2xl font-bold text-foreground">{customer.name}</h2>
          <div className="flex flex-wrap justify-center gap-4 mt-3 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Mail className="w-4 h-4" /> {customer.email}</span>
            {customer.phone && <span className="flex items-center gap-1"><Phone className="w-4 h-4" /> {customer.phone}</span>}
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <section className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Total Orders</p>
              <p className="text-2xl font-bold text-primary">{customer.total_orders || 0}</p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Total Spent</p>
              <p className="text-2xl font-bold text-emerald-600">{formatCurrency(customer.total_spent || 0)}</p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Avg Order Value</p>
              <p className="text-xl font-bold text-foreground">
                {customer.total_orders && customer.total_orders > 0 
                  ? formatCurrency((customer.total_spent || 0) / customer.total_orders)
                  : '$0.00'
                }
              </p>
            </div>
          </section>
          
          <section className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Customer Notes</h4>
              <Button variant="ghost" size="sm" className="h-8 px-2 text-primary" onClick={handleSaveNotes} disabled={isSaving || notes === customer.notes}>
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4 mr-1" />} 
                {isSaving ? "" : "Save"}
              </Button>
            </div>
            <Textarea 
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add dietary preferences, allergies, or special notes here..."
              className="resize-none min-h-[120px] focus-visible:ring-primary/20 border-gray-200"
            />
          </section>

          <section className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex flex-col gap-3">
             <div className="flex items-center gap-3 text-muted-foreground text-sm">
                <Calendar className="w-4 h-4" />
                Member since {customer.created_at ? format(new Date(customer.created_at), 'MMMM yyyy') : 'Unknown'}
             </div>
          </section>
        </div>
      </SheetContent>
    </Sheet>
  );
}

"use client";

import { useState, useEffect, useMemo } from "react";
import { toast } from "sonner";
import { Plus, Search, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PageWrapper } from "@/components/shared/PageWrapper";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CustomerCard } from "@/components/customers/CustomerCard";
import { CustomerDetailSheet } from "@/components/customers/CustomerDetailSheet";
import { AddCustomerDialog } from "@/components/customers/AddCustomerDialog";
import { Customer } from "@/lib/types";
import { api } from "@/lib/api";

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } }
};

type SortOption = 'Most Orders' | 'Most Spent' | 'Most Recent' | 'Alphabetical';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>('Most Orders');
  
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    fetchCustomers();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchCustomers = async () => {
    try {
      const data = await api.customers.getCustomers();
      setCustomers(data);
    } catch (error) {
      toast.error("Failed to load customers");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveCustomer = async (data: Omit<Customer, 'id' | 'created_at' | 'total_orders' | 'total_spent' | 'last_visit'>) => {
    try {
      const created = await api.customers.createCustomer(data);
      setCustomers([created, ...customers]);
      toast.success("Customer added successfully");
    } catch (error) {
      toast.error("Failed to add customer");
      throw error;
    }
  };

  const handleUpdateNotes = (id: string, notes: string) => {
    setCustomers(customers.map(c => c.id === id ? { ...c, notes } : c));
    if (selectedCustomer?.id === id) {
      setSelectedCustomer({ ...selectedCustomer, notes });
    }
  };

  const processedCustomers = useMemo(() => {
    // 1. Filter
    let result = customers.filter(c => {
      if (!debouncedSearch) return true;
      const q = debouncedSearch.toLowerCase();
      return c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q);
    });
    
    // 2. Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'Most Orders':
          return (b.total_orders || 0) - (a.total_orders || 0);
        case 'Most Spent':
          return (b.total_spent || 0) - (a.total_spent || 0);
        case 'Most Recent':
          return new Date(b.last_visit || 0).getTime() - new Date(a.last_visit || 0).getTime();
        case 'Alphabetical':
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });
    
    return result;
  }, [customers, debouncedSearch, sortBy]);

  return (
    <PageWrapper>
      <div className="space-y-6 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Customers</h1>
            <p className="text-muted-foreground text-sm mt-1">Manage your customer database and view order history.</p>
          </div>
          <motion.div whileTap={{ scale: 0.96 }}>
            <Button onClick={() => setDialogOpen(true)} className="rounded-xl shadow-sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Customer
            </Button>
          </motion.div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
          <div className="relative w-full sm:max-w-[400px] group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by name or email..." 
              className="pl-9 rounded-xl bg-gray-50 border-transparent focus-visible:ring-primary/20 focus-visible:bg-white shadow-none transition-all"
            />
          </div>
          
          <div className="w-full sm:w-auto flex items-center gap-3">
            <span className="text-sm font-medium text-muted-foreground shrink-0">Sort by:</span>
            <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
              <SelectTrigger className="w-[160px] rounded-xl border-gray-200">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Most Orders">Most Orders</SelectItem>
                <SelectItem value="Most Spent">Most Spent</SelectItem>
                <SelectItem value="Most Recent">Most Recent</SelectItem>
                <SelectItem value="Alphabetical">Alphabetical</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-44 w-full rounded-2xl" />
            ))}
          </div>
        ) : processedCustomers.length > 0 ? (
          <motion.ul 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {processedCustomers.map(customer => (
                <motion.li key={customer.id} variants={itemVariants} layout>
                  <CustomerCard 
                    customer={customer} 
                    onClick={(c) => { setSelectedCustomer(c); setSheetOpen(true); }}
                  />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
            <EmptyState 
              icon={Users}
              title="No customers found"
              description={searchQuery ? `No customers match "${searchQuery}".` : "Your customer database is currently empty."}
              actionLabel={searchQuery ? "Clear Search" : "Add First Customer"}
              onAction={searchQuery ? () => setSearchQuery("") : () => setDialogOpen(true)}
            />
          </div>
        )}

        <CustomerDetailSheet 
          customer={selectedCustomer}
          open={sheetOpen}
          onOpenChange={setSheetOpen}
          onUpdateNotes={handleUpdateNotes}
        />

        <AddCustomerDialog 
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          onSave={handleSaveCustomer}
        />
      </div>
    </PageWrapper>
  );
}

"use client";

import { useState, useEffect } from "react";
import { Plus, Search, UtensilsCrossed } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { PageWrapper } from "@/components/shared/PageWrapper";
import { EmptyState } from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { MenuItemCard } from "@/components/menu/MenuItemCard";
import { CategoryFilter } from "@/components/menu/CategoryFilter";
import { MenuItemDialog } from "@/components/menu/MenuItemDialog";
import { MenuItem } from "@/lib/types";
import { mockCategories } from "@/lib/mock-data";
import { api } from "@/lib/api";

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } }
};

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    fetchItems();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchItems = async () => {
    try {
      const data = await api.menu.getItems();
      setItems(data);
    } catch (error) {
      toast.error("Failed to load menu items");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async (data: Partial<MenuItem>) => {
    try {
      if (editingItem) {
        const updated = await api.menu.updateItem(editingItem.id, data);
        setItems(items.map(i => i.id === updated.id ? updated : i));
        toast.success("Item updated successfully");
      } else {
        const created = await api.menu.createItem(data as Omit<MenuItem, 'id'>);
        setItems([created, ...items]);
        toast.success("Menu item added successfully");
      }
    } catch (error) {
      toast.error("Failed to save item. Please try again.");
      throw error;
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.menu.deleteItem(id);
      setItems(items.filter(i => i.id !== id));
      toast.success("Item deleted");
    } catch (error) {
      toast.error("Failed to delete item");
    }
  };

  const handleToggleAvailability = async (id: string, isAvailable: boolean) => {
    try {
      setItems(items.map(i => i.id === id ? { ...i, is_available: isAvailable } : i));
      await api.menu.updateItem(id, { is_available: isAvailable });
      toast.success(`Item marked as ${isAvailable ? 'available' : 'unavailable'}`);
    } catch (error) {
      setItems(items.map(i => i.id === id ? { ...i, is_available: !isAvailable } : i));
      toast.error("Failed to update availability");
    }
  };

  const filteredItems = items.filter(item => {
    const matchesCat = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(debouncedSearch.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <PageWrapper>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">Menu Management</h1>
            <p className="text-muted-foreground text-sm mt-1">Manage items, categories, and availability.</p>
          </div>
          <motion.div whileTap={{ scale: 0.96 }}>
            <Button onClick={() => { setEditingItem(null); setDialogOpen(true); }} className="rounded-xl shadow-sm">
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
          </motion.div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="w-full sm:w-auto overflow-hidden">
            <CategoryFilter 
              categories={mockCategories} 
              selectedCategory={selectedCategory} 
              onSelect={setSelectedCategory} 
            />
          </div>
          
          <div className="relative w-full sm:w-[280px] shrink-0 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search items..." 
              className="pl-9 rounded-xl bg-white border-gray-200 focus-visible:ring-primary/20 shadow-sm"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="flex flex-col space-y-3">
                <Skeleton className="h-48 w-full rounded-2xl" />
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
            ))}
          </div>
        ) : filteredItems.length > 0 ? (
          <motion.ul 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-12"
          >
            <AnimatePresence>
              {filteredItems.map(item => (
                <motion.li key={item.id} variants={itemVariants} layout>
                  <MenuItemCard 
                    item={item} 
                    onEdit={(i) => { setEditingItem(i); setDialogOpen(true); }}
                    onDelete={handleDelete}
                    onToggleAvailability={handleToggleAvailability}
                  />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        ) : (
          <EmptyState 
            icon={UtensilsCrossed}
            title="No menu items found"
            description={searchQuery ? `No items match "${searchQuery}" in ${selectedCategory}.` : "You haven't added any menu items yet."}
            actionLabel={searchQuery ? "Clear Search" : "Add First Item"}
            onAction={searchQuery ? () => setSearchQuery("") : () => { setEditingItem(null); setDialogOpen(true); }}
          />
        )}

        <MenuItemDialog 
          open={dialogOpen} 
          onOpenChange={setDialogOpen} 
          item={editingItem}
          onSave={handleSave}
        />
      </div>
    </PageWrapper>
  );
}

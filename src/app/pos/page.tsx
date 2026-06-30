"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, 
  ChevronLeft, 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard, 
  Banknote, 
  ChefHat,
  Utensils
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { AnimatedPage } from "@/components/shared/AnimatedPage";
import { mockCategories, mockMenuItems } from "@/lib/mock-data";
import { MenuItem } from "@/lib/types";

interface CartItem extends MenuItem {
  quantity: number;
  notes?: string;
}

export default function POSPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);

  // Filter menu items
  const filteredItems = useMemo(() => {
    return mockMenuItems.filter(item => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Cart calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const taxRate = 0.10; // 10%
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  const addToCart = (menuItem: MenuItem) => {
    const existingItem = cart.find(item => item.id === menuItem.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === menuItem.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...menuItem, quantity: 1 }]);
    }
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(cart.map(item => 
      item.id === id 
        ? { ...item, quantity: Math.max(0, item.quantity + delta) }
        : item
    ).filter(item => item.quantity > 0));
  };

  const removeItem = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const clearCart = () => setCart([]);

  return (
    <AnimatedPage className="h-full flex flex-col lg:flex-row overflow-hidden bg-secondary/30">
      
      {/* LEFT & MIDDLE: Menu Area (Categories + Items) */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* POS Header */}
        <header className="h-16 bg-background border-b border-border flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-4">
            <Link href="/" className={buttonVariants({ variant: "ghost", size: "icon", className: "rounded-full" })}>
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight">
              <ChefHat className="w-6 h-6" />
              <span className="hidden sm:inline">RestoOS POS</span>
            </div>
          </div>
          
          <div className="flex-1 max-w-md mx-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search menu items..." 
                className="pl-9 bg-muted/50 border-none rounded-full"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full border bg-muted/20 text-xs font-medium text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Terminal 1 Online
            </div>
          </div>
        </header>

        <div className="flex flex-1 overflow-hidden">
          {/* Categories Sidebar */}
          <div className="w-24 md:w-48 bg-background border-r border-border shrink-0 overflow-y-auto">
            <div className="p-2 space-y-1">
              {mockCategories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`w-full text-left px-3 py-3 md:py-2.5 rounded-lg text-sm transition-all relative ${
                    selectedCategory === category 
                      ? "text-primary font-medium" 
                      : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {selectedCategory === category && (
                    <motion.div
                      layoutId="pos-category-active"
                      className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full"
                      initial={false}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="hidden md:inline">{category}</span>
                  <span className="md:hidden text-xs text-center block w-full truncate">
                    {category.substring(0, 3)}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items Grid */}
          <ScrollArea className="flex-1 bg-secondary/20 p-4 lg:p-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 lg:gap-6 pb-24">
              <AnimatePresence>
                {filteredItems.map((item) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    key={item.id}
                  >
                    <button
                      onClick={() => addToCart(item)}
                      className="w-full bg-background rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-border/50 text-left group flex flex-col h-full active:scale-95"
                    >
                      <div className="relative w-full aspect-square bg-muted">
                        <Image 
                          src={item.image_url} 
                          alt={item.name}
                          fill
                          sizes="(max-width: 768px) 50vw, 25vw"
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        {!item.is_available && (
                          <div className="absolute inset-0 bg-background/80 flex items-center justify-center backdrop-blur-sm">
                            <Badge variant="destructive">Sold Out</Badge>
                          </div>
                        )}
                      </div>
                      <div className="p-3 flex flex-col flex-1">
                        <p className="font-medium text-sm line-clamp-2 leading-tight mb-1 group-hover:text-primary transition-colors">
                          {item.name}
                        </p>
                        <p className="font-bold text-foreground mt-auto">
                          ${item.price.toFixed(2)}
                        </p>
                      </div>
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {filteredItems.length === 0 && (
                <div className="col-span-full py-12 text-center text-muted-foreground flex flex-col items-center">
                  <Search className="w-12 h-12 mb-4 opacity-20" />
                  <p>No menu items found for "{searchQuery}"</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* RIGHT: Order Ticket / Cart */}
      <div className="w-full lg:w-[400px] bg-background border-l border-border flex flex-col h-[50vh] lg:h-full shrink-0 shadow-[-10px_0_30px_-15px_rgba(0,0,0,0.05)] z-10">
        <div className="h-16 flex items-center justify-between px-6 border-b border-border bg-background shrink-0">
          <h2 className="font-bold text-lg">Current Order</h2>
          <Button variant="ghost" size="sm" onClick={clearCart} disabled={cart.length === 0} className="text-muted-foreground hover:text-destructive">
            <Trash2 className="w-4 h-4 mr-2" />
            Clear
          </Button>
        </div>

        <ScrollArea className="flex-1 p-4">
          <AnimatePresence initial={false}>
            {cart.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="h-full flex flex-col items-center justify-center text-muted-foreground space-y-4 py-12"
              >
                <div className="w-24 h-24 rounded-full bg-muted/50 flex items-center justify-center">
                  <Utensils className="w-10 h-10 opacity-20" />
                </div>
                <p className="text-sm">Your order ticket is empty</p>
              </motion.div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20, scale: 0.9 }}
                    className="bg-secondary/30 p-3 rounded-xl border border-border/50"
                  >
                    <div className="flex gap-3">
                      <div className="w-12 h-12 rounded-lg relative overflow-hidden bg-gray-100 shrink-0">
                        <Image src={item.image_url} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm truncate">{item.name}</h4>
                        <p className="text-primary font-medium text-sm">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-1 bg-background rounded-lg p-1 border border-border/50 shadow-sm">
                        <Button variant="ghost" size="icon" className="h-7 w-7 rounded-md hover:bg-muted" onClick={() => updateQuantity(item.id, -1)}>
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                        <Button variant="ghost" size="icon" className="h-7 w-7 rounded-md hover:bg-muted" onClick={() => updateQuantity(item.id, 1)}>
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-red-500 hover:bg-red-50 rounded-lg" onClick={() => removeItem(item.id)}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </ScrollArea>

        {/* Totals & Payment */}
        <div className="bg-background border-t border-border p-6 shrink-0 space-y-4">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span className="font-medium text-foreground">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Tax (10%)</span>
              <span className="font-medium text-foreground">${tax.toFixed(2)}</span>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <Button 
              size="lg" 
              variant="outline" 
              className="h-14 rounded-xl border-border hover:bg-secondary/50 font-medium"
              disabled={cart.length === 0}
            >
              <Banknote className="w-5 h-5 mr-2 text-muted-foreground" />
              Cash
            </Button>
            <Button 
              size="lg" 
              className="h-14 rounded-xl shadow-md font-medium text-base"
              disabled={cart.length === 0}
            >
              <CreditCard className="w-5 h-5 mr-2" />
              Pay Card
            </Button>
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
}

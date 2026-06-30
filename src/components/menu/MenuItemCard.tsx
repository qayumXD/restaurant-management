"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Edit2, Trash2, Check, X, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { MenuItem } from "@/lib/types";
import { formatCurrency } from "@/lib/utils/formatters";

interface MenuItemCardProps {
  item: MenuItem;
  onEdit: (item: MenuItem) => void;
  onDelete: (id: string) => void;
  onToggleAvailability: (id: string, isAvailable: boolean) => void;
}

export function MenuItemCard({ item, onEdit, onDelete, onToggleAvailability }: MenuItemCardProps) {
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -3, boxShadow: "0 12px 40px rgba(0,0,0,0.12)" }}
      transition={{ duration: 0.2 }}
      className={`bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col h-full transition-opacity ${!item.is_available ? 'opacity-70' : ''}`}
    >
      <div className="relative w-full h-48 bg-muted">
        <Image 
          src={item.image_url} 
          alt={item.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
        {!item.is_available && (
          <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] flex items-center justify-center">
            <Badge variant="destructive" className="text-sm px-3 py-1">Unavailable</Badge>
          </div>
        )}
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-white/90 text-black backdrop-blur-md hover:bg-white shadow-sm">
            {item.category}
          </Badge>
        </div>
      </div>
      
      <div className="p-4 flex flex-col flex-1">
        <div className="flex justify-between items-start gap-2 mb-2">
          <h3 className="font-semibold text-lg line-clamp-1 leading-tight">{item.name}</h3>
          <span className="font-bold text-primary">{formatCurrency(item.price)}</span>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
          {item.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <Switch 
              checked={item.is_available} 
              onCheckedChange={(c) => onToggleAvailability(item.id, c)}
            />
            <span className="text-xs font-medium text-muted-foreground">
              {item.is_available ? 'Active' : 'Hidden'}
            </span>
          </div>
          
          <div className="flex items-center gap-1 overflow-hidden h-8">
            <AnimatePresence mode="wait">
              {showConfirmDelete ? (
                <motion.div 
                  key="confirm"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center gap-1 bg-red-50 rounded-lg px-1"
                >
                  <span className="text-xs font-medium text-red-600 px-1">Delete?</span>
                  <Button variant="ghost" size="icon" className="w-6 h-6 text-red-600 hover:bg-red-100 rounded-md" onClick={() => onDelete(item.id)}>
                    <Check className="w-3.5 h-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="w-6 h-6 text-gray-500 hover:bg-gray-200 rounded-md" onClick={() => setShowConfirmDelete(false)}>
                    <X className="w-3.5 h-3.5" />
                  </Button>
                </motion.div>
              ) : (
                <motion.div 
                  key="actions"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex gap-1"
                >
                  <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg text-gray-500 hover:text-blue-600 hover:bg-blue-50" onClick={() => onEdit(item)}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg text-gray-500 hover:text-red-600 hover:bg-red-50" onClick={() => setShowConfirmDelete(true)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

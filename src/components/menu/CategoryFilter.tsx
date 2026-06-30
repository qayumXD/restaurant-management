"use client";

import { motion } from "framer-motion";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelect: (category: string) => void;
}

export function CategoryFilter({ categories, selectedCategory, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
            selectedCategory === category 
              ? "text-primary" 
              : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
          }`}
        >
          {selectedCategory === category && (
            <motion.div
              layoutId="category-tab"
              className="absolute inset-0 bg-primary/10 rounded-full"
              initial={false}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">{category}</span>
        </button>
      ))}
    </div>
  );
}

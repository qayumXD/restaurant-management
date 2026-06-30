"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Plus, GripVertical, Trash2 } from "lucide-react";
import { 
  DndContext, 
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table } from "@/lib/types";
import { mockTables } from "@/lib/mock-data";

function SortableTableItem({ table, onDelete }: { table: Table, onDelete: (id: string) => void }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: table.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 1 : 0,
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className={`flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm transition-shadow ${isDragging ? 'shadow-md opacity-90' : ''}`}
    >
      <div 
        {...attributes} 
        {...listeners}
        className="cursor-grab active:cursor-grabbing p-1 text-muted-foreground hover:text-foreground"
      >
        <GripVertical className="w-5 h-5" />
      </div>
      
      <div className="flex-1 grid grid-cols-3 gap-4 items-center">
        <div>
          <span className="text-xs text-muted-foreground block mb-1">Number</span>
          <span className="font-semibold">{table.table_number}</span>
        </div>
        <div>
          <span className="text-xs text-muted-foreground block mb-1">Capacity</span>
          <span className="font-medium">{table.capacity} pax</span>
        </div>
        <div>
          <span className="text-xs text-muted-foreground block mb-1">Status</span>
          <span className="text-sm font-medium">{table.status}</span>
        </div>
      </div>
      
      <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg shrink-0" onClick={() => onDelete(table.id)}>
        <Trash2 className="w-4 h-4" />
      </Button>
    </div>
  );
}

export function TableManagement() {
  const [tables, setTables] = useState(mockTables);
  const [newTable, setNewTable] = useState({ number: "", capacity: 4 });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (over && active.id !== over.id) {
      setTables((items) => {
        const oldIndex = items.findIndex(i => i.id === active.id);
        const newIndex = items.findIndex(i => i.id === over.id);
        
        return arrayMove(items, oldIndex, newIndex);
      });
      toast.success("Table order updated");
    }
  };

  const handleAddTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTable.number) return;
    
    const table: Table = {
      id: `t${Date.now()}`,
      table_number: newTable.number,
      capacity: newTable.capacity,
      status: 'Available'
    };
    
    setTables([...tables, table]);
    setNewTable({ number: "", capacity: 4 });
    toast.success("Table added successfully");
  };

  const handleDelete = (id: string) => {
    setTables(tables.filter(t => t.id !== id));
    toast.success("Table deleted");
  };

  return (
    <div className="space-y-8">
      <form onSubmit={handleAddTable} className="flex items-end gap-4 p-5 bg-gray-50/50 rounded-2xl border border-gray-100">
        <div className="space-y-2 flex-1">
          <Label htmlFor="t_number">Table Number</Label>
          <Input 
            id="t_number"
            value={newTable.number}
            onChange={e => setNewTable({ ...newTable, number: e.target.value })}
            placeholder="e.g. T-14"
            className="bg-white focus-visible:ring-primary/20"
            required
          />
        </div>
        <div className="space-y-2 w-32">
          <Label htmlFor="t_cap">Capacity</Label>
          <Select 
            value={newTable.capacity.toString()} 
            onValueChange={v => setNewTable({ ...newTable, capacity: parseInt(v as string) || 4 })}
          >
            <SelectTrigger id="t_cap" className="bg-white focus:ring-primary/20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[2, 4, 6, 8, 10, 12].map(n => (
                <SelectItem key={n} value={n.toString()}>{n} pax</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button type="submit" className="rounded-xl shadow-sm h-10">
          <Plus className="w-4 h-4 mr-2" />
          Add Table
        </Button>
      </form>

      <div>
        <h3 className="font-semibold text-foreground mb-4">Reorder Tables</h3>
        <DndContext 
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext 
            items={tables.map(t => t.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-3">
              {tables.map((table) => (
                <SortableTableItem 
                  key={table.id} 
                  table={table} 
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </div>
    </div>
  );
}

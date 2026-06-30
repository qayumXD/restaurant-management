"use client";

import { Bell, Menu, Search } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sidebar } from "./Sidebar";
import { formatDistanceToNow } from "date-fns";

const mockNotifications = [
  { id: 1, title: "New Order", message: "Table 4 just placed an order", time: new Date(Date.now() - 1000 * 60 * 5), read: false },
  { id: 2, title: "Low Stock", message: "Tomatoes are running low", time: new Date(Date.now() - 1000 * 60 * 30), read: false },
  { id: 3, title: "Staff Alert", message: "Shift change in 15 minutes", time: new Date(Date.now() - 1000 * 60 * 60), read: true },
];

export function Topbar() {
  return (
    <header className="h-16 border-b border-border bg-background flex items-center justify-between px-4 md:px-6 sticky top-0 z-30">
      <div className="flex items-center gap-4 md:hidden">
        <Sheet>
          <SheetTrigger 
            className={buttonVariants({ variant: "ghost", size: "icon", className: "md:hidden" })}
          >
            <Menu className="w-5 h-5" />
            <span className="sr-only">Toggle Menu</span>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64 border-r-0">
            <Sidebar className="w-full border-none" />
          </SheetContent>
        </Sheet>
      </div>

      <div className="flex-1 max-w-md hidden md:flex items-center relative">
        <Search className="w-4 h-4 absolute left-3 text-muted-foreground" />
        <Input 
          type="search" 
          placeholder="Search orders, customers, or items... (Cmd+K)" 
          className="pl-9 bg-muted/50 border-none focus-visible:ring-primary/20" 
        />
      </div>

      <div className="flex items-center gap-4 ml-auto">
        <DropdownMenu>
          <DropdownMenuTrigger className={buttonVariants({ variant: "ghost", size: "icon", className: "relative group" })}>
            <Bell className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full border-2 border-background" />
            <span className="sr-only">Notifications</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 p-0 rounded-xl overflow-hidden shadow-lg border-border/50">
            <div className="p-4 bg-muted/30 border-b border-border/50">
              <h4 className="font-semibold text-base">Notifications</h4>
              <p className="text-xs text-muted-foreground mt-1">You have 2 unread messages</p>
            </div>
            <div className="max-h-[300px] overflow-y-auto py-2">
              {mockNotifications.map((notif) => (
                <DropdownMenuItem key={notif.id} className="px-4 py-3 cursor-pointer focus:bg-muted/50 rounded-none border-b border-border/30 last:border-0 flex flex-col items-start gap-1">
                  <div className="flex items-center justify-between w-full">
                    <span className={`text-sm font-semibold ${notif.read ? 'text-muted-foreground' : 'text-foreground'}`}>
                      {notif.title}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {formatDistanceToNow(notif.time, { addSuffix: true })}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground line-clamp-1">{notif.message}</span>
                </DropdownMenuItem>
              ))}
            </div>
            <div className="p-2 bg-muted/30 border-t border-border/50">
              <Button variant="ghost" className="w-full text-xs text-primary hover:text-primary hover:bg-primary/10 h-8">
                Mark all as read
              </Button>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

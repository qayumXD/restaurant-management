import { mockMenuItems, mockOrders, mockTables, mockCategories, mockCustomers } from "./mock-data";
import { MenuItem, Order, Customer, Table } from "./types";

// In-memory data store for the session
let menuItems = [...mockMenuItems];
let orders = [...mockOrders];
let tables = [...mockTables];
let customers = [...mockCustomers];

// Dummy delay to simulate network request
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  menu: {
    async getItems(): Promise<MenuItem[]> {
      await delay(400);
      return [...menuItems];
    },
    async createItem(item: Omit<MenuItem, 'id'>): Promise<MenuItem> {
      await delay(500);
      const newItem = { ...item, id: `m${Date.now()}` };
      menuItems = [newItem, ...menuItems];
      return newItem;
    },
    async updateItem(id: string, data: Partial<MenuItem>): Promise<MenuItem> {
      await delay(500);
      const index = menuItems.findIndex(i => i.id === id);
      if (index === -1) throw new Error("Item not found");
      menuItems[index] = { ...menuItems[index], ...data };
      return menuItems[index];
    },
    async deleteItem(id: string): Promise<void> {
      await delay(400);
      menuItems = menuItems.filter(i => i.id !== id);
    }
  },
  
  orders: {
    async getOrders(): Promise<Order[]> {
      await delay(400);
      return [...orders];
    },
    async updateStatus(id: string, status: Order['status']): Promise<Order> {
      await delay(500);
      const index = orders.findIndex(o => o.id === id);
      if (index === -1) throw new Error("Order not found");
      orders[index] = { ...orders[index], status };
      return orders[index];
    },
    async createOrder(order: Omit<Order, 'id' | 'created_at'>): Promise<Order> {
      await delay(600);
      const newOrder = { 
        ...order, 
        id: `ORD-${Math.floor(Math.random() * 10000)}`,
        created_at: new Date().toISOString()
      };
      orders = [newOrder, ...orders];
      return newOrder;
    }
  },
  
  customers: {
    async getCustomers(): Promise<Customer[]> {
      await delay(300);
      return [...customers];
    },
    async createCustomer(customer: Omit<Customer, 'id' | 'created_at'>): Promise<Customer> {
      await delay(500);
      const newCustomer = {
        ...customer,
        id: `c${Date.now()}`,
        created_at: new Date().toISOString(),
        total_orders: 0,
        total_spent: 0,
        last_visit: new Date().toISOString()
      };
      customers = [newCustomer, ...customers];
      return newCustomer;
    },
    async updateNotes(id: string, notes: string): Promise<Customer> {
      await delay(300);
      const index = customers.findIndex(c => c.id === id);
      if (index === -1) throw new Error("Customer not found");
      customers[index] = { ...customers[index], notes };
      return customers[index];
    }
  }
};

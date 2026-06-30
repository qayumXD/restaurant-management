export type OrderStatus = 'Pending' | 'Preparing' | 'Ready' | 'Completed' | 'Cancelled';
export type OrderType = 'Dine In' | 'Takeaway' | 'Delivery';

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  image_url: string;
  description: string;
  is_available: boolean;
  created_at?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  total_orders?: number;
  total_spent?: number;
  last_visit?: string;
  created_at?: string;
  notes?: string;
}

export interface Table {
  id: string;
  table_number: string;
  capacity: number;
  status: 'Available' | 'Occupied' | 'Reserved';
  created_at?: string;
}

export interface OrderItem {
  id: string;
  order_id?: string;
  menu_item_id: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
  menu_item?: MenuItem;
}

export interface Order {
  id: string;
  customer_id?: string | null;
  customer_name: string;
  table_id?: string | null;
  status: OrderStatus;
  order_type: OrderType;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  created_at: string;
  items: OrderItem[];
  table?: Table;
  customer?: Customer;
}

export interface RestaurantProfile {
  id: string;
  name: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  logo_url: string;
  tax_rate: number;
  currency: string;
  enable_discounts: boolean;
  default_discount: number;
}

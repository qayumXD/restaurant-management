import { MenuItem, Order, Customer, Table, OrderItem, OrderStatus, OrderType } from './types';

export const mockCategories = [
  "All",
  "Appetizers",
  "Main Course",
  "Noodles & Rice",
  "Desserts",
  "Drinks",
  "Soups",
  "Vegetarian",
  "Seafood"
];

export const mockMenuItems: MenuItem[] = [
  {
    id: "m1",
    name: "Truffle Mushroom Risotto",
    category: "Main Course",
    price: 24.50,
    image_url: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&q=80&w=800",
    description: "Arborio rice cooked slowly with wild mushrooms, truffle oil, and parmesan.",
    is_available: true
  },
  {
    id: "m2",
    name: "Wagyu Beef Burger",
    category: "Main Course",
    price: 28.00,
    image_url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
    description: "Premium wagyu patty, caramelized onions, aged cheddar, brioche bun.",
    is_available: true
  },
  {
    id: "m3",
    name: "Spicy Tuna Tartare",
    category: "Appetizers",
    price: 18.00,
    image_url: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&q=80&w=800",
    description: "Fresh sashimi-grade tuna, avocado, sesame ginger dressing, wonton crisps.",
    is_available: true
  },
  {
    id: "m4",
    name: "Pad Thai Noodles",
    category: "Noodles & Rice",
    price: 19.50,
    image_url: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&q=80&w=800",
    description: "Rice noodles, shrimp, tofu, egg, peanuts, tamarind sauce.",
    is_available: true
  },
  {
    id: "m5",
    name: "Matcha Mille Crepe",
    category: "Desserts",
    price: 12.00,
    image_url: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&q=80&w=800",
    description: "20 layers of delicate crepes with premium matcha cream.",
    is_available: true
  },
  {
    id: "m6",
    name: "Artisan Iced Latte",
    category: "Drinks",
    price: 6.50,
    image_url: "https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800",
    description: "Single origin espresso over ice with oat milk.",
    is_available: true
  },
  {
    id: "m7",
    name: "Lobster Bisque",
    category: "Soups",
    price: 16.00,
    image_url: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=800",
    description: "Rich and creamy lobster soup served with garlic crostini.",
    is_available: true
  },
  {
    id: "m8",
    name: "Crispy Calamari",
    category: "Appetizers",
    price: 15.00,
    image_url: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80",
    description: "Lightly dusted squid rings, lemon garlic aioli.",
    is_available: true
  },
  {
    id: "m9",
    name: "Roasted Eggplant",
    category: "Vegetarian",
    price: 21.00,
    image_url: "https://images.unsplash.com/photo-1625938144755-652e08e359b7?auto=format&fit=crop&q=80&w=800",
    description: "Miso glazed eggplant with sesame seeds and scallions.",
    is_available: true
  },
  {
    id: "m10",
    name: "Grilled Salmon",
    category: "Seafood",
    price: 32.00,
    image_url: "https://images.unsplash.com/photo-1485921325833-c519f76c4927?auto=format&fit=crop&q=80&w=800",
    description: "Atlantic salmon, asparagus, lemon butter sauce.",
    is_available: true
  }
];

export const mockTables: Table[] = Array.from({ length: 12 }).map((_, i) => ({
  id: `t${i + 1}`,
  table_number: `T-${i + 1}`,
  capacity: i < 4 ? 2 : (i < 9 ? 4 : 8),
  status: i % 3 === 0 ? 'Occupied' : 'Available',
}));

export const mockOrders: Order[] = [
  {
    id: "ORD-8091",
    customer_name: "Sarah Jenkins",
    table_id: "t1",
    status: "Preparing",
    order_type: "Dine In",
    subtotal: 52.50,
    tax: 5.25,
    discount: 0,
    total: 57.75,
    created_at: "2024-06-29T20:45:00.000Z",
    items: [
      { id: "i1", menu_item_id: "m1", quantity: 1, unit_price: 24.50, subtotal: 24.50, menu_item: mockMenuItems[0] },
      { id: "i2", menu_item_id: "m2", quantity: 1, unit_price: 28.00, subtotal: 28.00, menu_item: mockMenuItems[1] }
    ]
  },
  {
    id: "ORD-8090",
    customer_name: "Michael Chen",
    status: "Completed",
    order_type: "Delivery",
    subtotal: 19.50,
    tax: 1.95,
    discount: 0,
    total: 21.45,
    created_at: "2024-06-29T20:15:00.000Z",
    items: [
      { id: "i3", menu_item_id: "m4", quantity: 1, unit_price: 19.50, subtotal: 19.50, menu_item: mockMenuItems[3] }
    ]
  },
  {
    id: "ORD-8089",
    customer_name: "Emily Davis",
    table_id: "t4",
    status: "Pending",
    order_type: "Dine In",
    subtotal: 66.00,
    tax: 6.60,
    discount: 0,
    total: 72.60,
    created_at: "2024-06-29T20:55:00.000Z",
    items: [
      { id: "i4", menu_item_id: "m10", quantity: 1, unit_price: 32.00, subtotal: 32.00, menu_item: mockMenuItems[9] },
      { id: "i5", menu_item_id: "m7", quantity: 1, unit_price: 16.00, subtotal: 16.00, menu_item: mockMenuItems[6] },
      { id: "i6", menu_item_id: "m3", quantity: 1, unit_price: 18.00, subtotal: 18.00, menu_item: mockMenuItems[2] }
    ]
  }
];

export const mockCustomers: Customer[] = [
  { id: "c1", name: "Sarah Jenkins", email: "sarah.j@example.com", phone: "+1 555-0100", total_orders: 12, total_spent: 450.50, last_visit: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), created_at: "2023-01-15T00:00:00.000Z", notes: "Prefers window seating." },
  { id: "c2", name: "Michael Chen", email: "mchen@example.com", phone: "+1 555-0101", total_orders: 5, total_spent: 125.75, last_visit: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(), created_at: "2023-05-20T00:00:00.000Z" },
  { id: "c3", name: "Emily Davis", email: "emily.d@example.com", phone: "+1 555-0102", total_orders: 28, total_spent: 1250.00, last_visit: new Date().toISOString(), created_at: "2022-11-05T00:00:00.000Z", notes: "Allergic to peanuts." },
  { id: "c4", name: "James Wilson", email: "jwilson88@example.com", phone: "+1 555-0103", total_orders: 2, total_spent: 45.00, last_visit: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(), created_at: "2024-02-10T00:00:00.000Z" },
  { id: "c5", name: "Olivia Martinez", email: "olivia.m@example.com", phone: "+1 555-0104", total_orders: 19, total_spent: 890.25, last_visit: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(), created_at: "2023-08-01T00:00:00.000Z" },
];

// Stats calculation based on mock data
export const calculateStats = () => {
  const todaysOrders = mockOrders;
  const revenue = todaysOrders.reduce((sum, ord) => sum + ord.total, 0);
  const activeTables = mockTables.filter(t => t.status === 'Occupied').length;

  return {
    revenue,
    ordersCount: todaysOrders.length,
    activeTables,
    totalTables: mockTables.length,
    customersCount: 142 // Mock total customers
  };
};

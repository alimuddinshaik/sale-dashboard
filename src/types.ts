export interface PizzaSale {
  pizza_id: number;
  order_id: number;
  pizza_name_id: string;
  quantity: number;
  order_date: string;
  order_time: string;
  unit_price: number;
  total_price: number;
  pizza_size: string;
  pizza_category: string;
  pizza_ingredients: string;
  pizza_name: string;
}

export interface KPIStats {
  totalRevenue: number;
  totalOrders: number;
  totalPizzasSold: number;
  avgOrderValue: number;
  bestSellingPizza: string;
  topCategory: string;
  highestSellingDay: string;
  slowestDay: string;
}

export interface ChartData {
  dailySales: { date: string; sales: number }[];
  hourlySales: { hour: string; sales: number }[];
  revenueByCategory: { category: string; revenue: number }[];
  revenueBySize: { size: string; revenue: number }[];
  topPizzas: { name: string; quantity: number }[];
  topIngredients: { ingredient: string; revenue: number }[];
}

export interface Insight {
  type: 'success' | 'warning' | 'info' | 'danger';
  message: string;
  metric?: string;
  change?: number;
}

export interface Anomaly {
  date: string;
  value: number;
  expected: number;
  deviation: number;
}

export interface SimulationState {
  isActive: boolean;
  speed: number; // 1x, 5x, 10x
  currentTime: Date;
  recentOrders: PizzaSale[];
}

export interface DashboardData {
  kpi: KPIStats;
  charts: ChartData;
  insights: Insight[];
  anomalies: Anomaly[];
  rawOrders: PizzaSale[];
}

import type { PizzaSale, DashboardData, KPIStats, ChartData } from '../types';
import { parse, format } from 'date-fns';

export const processData = (data: PizzaSale[]): DashboardData => {
    let totalRevenue = 0;
    let totalPizzasSold = 0;
    const uniqueOrders = new Set<number>();
    const salesByDate: Record<string, number> = {};
    const salesByHour: Record<string, number> = {};
    const revenueByCategory: Record<string, number> = {};
    const revenueBySize: Record<string, number> = {};
    const pizzaCountByName: Record<string, number> = {};
    const revenueByIngredient: Record<string, number> = {};
    const salesByDayOfWeek: Record<string, number> = {};

    data.forEach((sale) => {
        const revenue = sale.total_price;
        const quantity = sale.quantity;

        totalRevenue += revenue;
        totalPizzasSold += quantity;
        uniqueOrders.add(sale.order_id);

        // Date processing
        // Assuming date format is M/d/yyyy e.g. 1/1/2015
        // We can just use the string as key for daily trend if it's consistent, 
        // but better to parse to ensure sorting.
        // However, for aggregation, the string from CSV is fine if we sort later.
        const dateKey = sale.order_date;
        salesByDate[dateKey] = (salesByDate[dateKey] || 0) + revenue;

        // Day of week
        try {
            const dateObj = parse(sale.order_date, 'M/d/yyyy', new Date());
            const dayName = format(dateObj, 'EEEE'); // Monday, Tuesday...
            salesByDayOfWeek[dayName] = (salesByDayOfWeek[dayName] || 0) + revenue;
        } catch (e) {
            // console.error('Error parsing date', sale.order_date);
        }

        // Hour processing
        // Time format: HH:mm:ss
        if (typeof sale.order_time === 'string') {
            const hour = sale.order_time.split(':')[0];
            salesByHour[hour] = (salesByHour[hour] || 0) + revenue;
        }

        // Category
        if (sale.pizza_category) {
            revenueByCategory[sale.pizza_category] = (revenueByCategory[sale.pizza_category] || 0) + revenue;
        }

        // Size
        if (sale.pizza_size) {
            revenueBySize[sale.pizza_size] = (revenueBySize[sale.pizza_size] || 0) + revenue;
        }

        // Top Pizzas
        if (sale.pizza_name) {
            pizzaCountByName[sale.pizza_name] = (pizzaCountByName[sale.pizza_name] || 0) + quantity;
        }

        // Ingredients
        if (typeof sale.pizza_ingredients === 'string') {
            const ingredients = sale.pizza_ingredients.split(',').map(i => i.trim());
            ingredients.forEach(ing => {
                revenueByIngredient[ing] = (revenueByIngredient[ing] || 0) + revenue;
            });
        }
    });

    // KPI Calculations
    const totalOrders = uniqueOrders.size;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Best Selling Pizza
    let bestSellingPizza = '';
    let maxPizzaCount = 0;
    Object.entries(pizzaCountByName).forEach(([name, count]) => {
        if (count > maxPizzaCount) {
            maxPizzaCount = count;
            bestSellingPizza = name;
        }
    });

    // Top Category
    let topCategory = '';
    let maxCategoryRevenue = 0;
    Object.entries(revenueByCategory).forEach(([cat, rev]) => {
        if (rev > maxCategoryRevenue) {
            maxCategoryRevenue = rev;
            topCategory = cat;
        }
    });

    // Highest/Slowest Day
    let highestSellingDay = '';
    let maxDayRevenue = 0;
    let slowestDay = '';
    let minDayRevenue = Infinity;

    Object.entries(salesByDayOfWeek).forEach(([day, rev]) => {
        if (rev > maxDayRevenue) {
            maxDayRevenue = rev;
            highestSellingDay = day;
        }
        if (rev < minDayRevenue) {
            minDayRevenue = rev;
            slowestDay = day;
        }
    });

    const kpi: KPIStats = {
        totalRevenue,
        totalOrders,
        totalPizzasSold,
        avgOrderValue,
        bestSellingPizza,
        topCategory,
        highestSellingDay,
        slowestDay
    };

    // Chart Data Formatting

    // Sort daily sales by date
    const sortedDates = Object.keys(salesByDate).sort((a, b) => {
        const dateA = parse(a, 'M/d/yyyy', new Date());
        const dateB = parse(b, 'M/d/yyyy', new Date());
        return dateA.getTime() - dateB.getTime();
    });

    const charts: ChartData = {
        dailySales: sortedDates.map(date => ({ date, sales: salesByDate[date] })),
        hourlySales: Object.keys(salesByHour).sort((a, b) => parseInt(a) - parseInt(b)).map(hour => ({ hour: `${hour}:00`, sales: salesByHour[hour] })),
        revenueByCategory: Object.entries(revenueByCategory).map(([category, revenue]) => ({ category, revenue })),
        revenueBySize: Object.entries(revenueBySize).map(([size, revenue]) => ({ size, revenue })),
        topPizzas: Object.entries(pizzaCountByName)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 10)
            .map(([name, quantity]) => ({ name, quantity })),
        topIngredients: Object.entries(revenueByIngredient)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 20) // Top 20 ingredients
            .map(([ingredient, revenue]) => ({ ingredient, revenue }))
    };

    // AI Insights Generation
    const insights: any[] = []; // Using any for now to avoid circular dependency issues if types aren't fully propagated yet

    // 1. Revenue Insight
    if (totalRevenue > 0) {
        insights.push({
            type: 'info',
            message: `Total revenue has reached $${totalRevenue.toLocaleString()}.`,
            metric: 'Revenue'
        });
    }

    // 2. Peak Hour Insight
    let peakHour = '';
    let maxHourSales = 0;
    Object.entries(salesByHour).forEach(([h, s]) => {
        if (s > maxHourSales) {
            maxHourSales = s;
            peakHour = h;
        }
    });
    if (peakHour) {
        insights.push({
            type: 'success',
            message: `Peak sales hour is ${peakHour}:00 with $${maxHourSales.toLocaleString()} revenue.`,
            metric: 'Peak Hour'
        });
    }

    // 3. Category Insight
    if (topCategory) {
        insights.push({
            type: 'success',
            message: `${topCategory} pizzas are leading sales, contributing significantly to total revenue.`,
            metric: 'Top Category'
        });
    }

    // 4. Anomaly Detection (Simplified)
    // Check if yesterday's sales were significantly lower than average
    const anomalies: any[] = [];
    const dailyValues = Object.values(salesByDate);
    if (dailyValues.length > 5) {
        const avgDaily = dailyValues.reduce((a, b) => a + b, 0) / dailyValues.length;
        const stdDev = Math.sqrt(dailyValues.map(x => Math.pow(x - avgDaily, 2)).reduce((a, b) => a + b) / dailyValues.length);

        sortedDates.forEach(date => {
            const val = salesByDate[date];
            if (Math.abs(val - avgDaily) > stdDev * 2) {
                anomalies.push({
                    date,
                    value: val,
                    expected: avgDaily,
                    deviation: val - avgDaily
                });

                if (val < avgDaily) {
                    insights.push({
                        type: 'warning',
                        message: `Unusual drop in sales detected on ${date}.`,
                        metric: 'Anomaly'
                    });
                } else {
                    insights.push({
                        type: 'success',
                        message: `Exceptional sales performance on ${date}!`,
                        metric: 'Anomaly'
                    });
                }
            }
        });
    }

    return { kpi, charts, insights, anomalies, rawOrders: data };
};

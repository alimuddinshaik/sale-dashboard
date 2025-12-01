import { useState, useEffect, useRef, useCallback } from 'react';
import type { PizzaSale } from '../types';

interface UseRealTimeSimulationProps {
    initialData: PizzaSale[];
    enabled: boolean;
}

export const useRealTimeSimulation = ({ initialData, enabled }: UseRealTimeSimulationProps) => {
    const [currentData, setCurrentData] = useState<PizzaSale[]>([]);
    const [recentOrders, setRecentOrders] = useState<PizzaSale[]>([]);
    const [currentTime, setCurrentTime] = useState<Date>(new Date());

    // Simulation state
    const dataIndexRef = useRef(0);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    // Initialize simulation when data is loaded
    useEffect(() => {
        if (initialData.length > 0 && currentData.length === 0) {
            // Sort data by date/time to ensure chronological order
            const sorted = [...initialData].sort((a, b) => {
                const dateA = new Date(`${a.order_date} ${a.order_time}`);
                const dateB = new Date(`${b.order_date} ${b.order_time}`);
                return dateA.getTime() - dateB.getTime();
            });

            // Start with first 80% of data as "historical"
            const splitIndex = Math.floor(sorted.length * 0.8);
            setCurrentData(sorted.slice(0, splitIndex));
            dataIndexRef.current = splitIndex;

            // Set current time to the last order time
            const lastOrder = sorted[splitIndex - 1];
            if (lastOrder) {
                setCurrentTime(new Date(`${lastOrder.order_date} ${lastOrder.order_time}`));
            }
        }
    }, [initialData]);

    const processNextBatch = useCallback(() => {
        if (!initialData.length || dataIndexRef.current >= initialData.length) return;

        // Simulate "live" orders coming in
        // In a real app, this would be a WebSocket or polling
        // Here we just advance the pointer in our sorted dataset

        const batchSize = Math.floor(Math.random() * 3) + 1; // 1-3 orders per tick
        const nextIndex = Math.min(dataIndexRef.current + batchSize, initialData.length);
        const newOrders = initialData.slice(dataIndexRef.current, nextIndex);

        if (newOrders.length > 0) {
            setCurrentData(prev => [...prev, ...newOrders]);
            setRecentOrders(prev => [...newOrders, ...prev].slice(0, 50)); // Keep last 50
            dataIndexRef.current = nextIndex;

            const lastOrder = newOrders[newOrders.length - 1];
            setCurrentTime(new Date(`${lastOrder.order_date} ${lastOrder.order_time}`));
        }
    }, [initialData]);

    useEffect(() => {
        if (enabled && initialData.length > 0) {
            intervalRef.current = setInterval(processNextBatch, 2000); // Update every 2 seconds
        }

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [enabled, initialData, processNextBatch]);

    return {
        currentData,
        recentOrders,
        currentTime,
        progress: (dataIndexRef.current / initialData.length) * 100
    };
};

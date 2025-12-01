import { useState, useEffect } from 'react';
import Papa from 'papaparse';
import type { PizzaSale, DashboardData } from '../types';
import { processData } from '../utils/dataProcessing';
import { useRealTimeSimulation } from './useRealTimeSimulation';

export const usePizzaData = () => {
    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [rawData, setRawData] = useState<PizzaSale[]>([]);

    const [filters, setFilters] = useState({
        category: 'All',
        size: 'All',
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('/pizza_sales.csv');
                if (!response.ok) {
                    throw new Error(`Failed to fetch CSV: ${response.status} ${response.statusText}`);
                }

                const reader = response.body?.getReader();
                const result = await reader?.read();
                const decoder = new TextDecoder('utf-8');
                const csv = decoder.decode(result?.value);

                // Check for HTML response (404/500)
                if (csv.trim().startsWith('<!DOCTYPE html>')) {
                    throw new Error('Server returned HTML instead of CSV. Likely 404 Not Found.');
                }

                Papa.parse(csv, {
                    header: true,
                    dynamicTyping: true,
                    skipEmptyLines: true,
                    complete: (results) => {
                        if (results.errors.length > 0) {
                            console.error('CSV Parse Errors:', results.errors);
                            // Only fail if no data was parsed
                            if (results.data.length === 0) {
                                setError('Failed to parse CSV data: ' + results.errors[0].message);
                                setLoading(false);
                                return;
                            }
                        }

                        const parsedData = results.data as PizzaSale[];
                        console.log('Total Parsed Rows:', parsedData.length);

                        // Filter out invalid rows (e.g. empty lines or missing critical fields)
                        const validData = parsedData.filter(item =>
                            item.pizza_id &&
                            item.total_price != null &&
                            item.order_date &&
                            item.order_time
                        );
                        console.log('Valid Rows:', validData.length);

                        if (validData.length === 0) {
                            setError('No valid data found in CSV.');
                            setLoading(false);
                            return;
                        }

                        setRawData(validData);
                        setLoading(false);
                    },
                    error: (err: Error) => {
                        console.error('Papa Parse Error:', err);
                        setError(err.message);
                        setLoading(false);
                    }
                });
            } catch (err) {
                console.error('Fetch Error:', err);
                setError(err instanceof Error ? err.message : 'An unknown error occurred');
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const { currentData, recentOrders, currentTime, progress } = useRealTimeSimulation({
        initialData: rawData,
        enabled: !loading && !error
    });

    useEffect(() => {
        if (currentData.length === 0) return;

        let filtered = currentData;

        if (filters.category !== 'All') {
            filtered = filtered.filter(item => item.pizza_category === filters.category);
        }

        if (filters.size !== 'All') {
            filtered = filtered.filter(item => item.pizza_size === filters.size);
        }

        const processed = processData(filtered);
        setData(processed);
    }, [filters, currentData]);

    const updateFilter = (key: 'category' | 'size', value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    return {
        data,
        loading,
        error,
        filters,
        updateFilter,
        recentOrders,
        currentTime,
        progress,
        insights: data?.insights || [],
        anomalies: data?.anomalies || []
    };
};

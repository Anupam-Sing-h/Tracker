"use client";

import { useExpenses } from "@/context/expense-context";
import { MOOD_CONFIG, Mood } from "@/types/expense";
import { eachDayOfInterval, endOfMonth, format, isSameDay, startOfMonth } from "date-fns";
import { useMemo } from "react";
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "./ui/card";

export function MonthlyChart() {
    const { expenses, selectedDate } = useExpenses();

    // Aggregate data for the selected month
    const chartData = useMemo(() => {
        const start = startOfMonth(selectedDate);
        const end = endOfMonth(selectedDate);
        const days = eachDayOfInterval({ start, end });

        return days.map((day) => {
            // Filter expenses for this specific day
            const dailyExpenses = expenses.filter((e) => isSameDay(new Date(e.timestamp), day));

            // Calculate total spend
            const totalAmount = dailyExpenses.reduce((sum, e) => sum + e.amount, 0);

            // Determine dominant mood
            if (totalAmount === 0) {
                return {
                    day: format(day, "d"), // 1, 2, 3
                    fullDate: format(day, "MMM d, yyyy"),
                    amount: 0,
                    moodColor: "#e5e7eb", // Gray-200 for empty
                    moodLabel: "No Spend",
                };
            }

            const moodCounts = dailyExpenses.reduce((acc, e) => {
                acc[e.mood] = (acc[e.mood] || 0) + e.amount; // Weight by spend amount
                return acc;
            }, {} as Record<string, number>);

            const dominantMood = Object.entries(moodCounts).sort((a, b) => (b[1] as number) - (a[1] as number))[0][0] as Mood;
            const config = MOOD_CONFIG[dominantMood];

            return {
                day: format(day, "d"),
                fullDate: format(day, "MMM d, yyyy"),
                amount: totalAmount,
                moodColor: getColorValue(dominantMood),
                moodLabel: config.label,
                moodIcon: config.icon,
            };
        });
    }, [expenses, selectedDate]);

    const totalMonthlySpend = chartData.reduce((sum, day) => sum + day.amount, 0);

    return (
        <Card className="mb-6 p-6">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                        {format(selectedDate, "MMMM")} Overview
                    </h3>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                        ${totalMonthlySpend.toFixed(2)}
                    </p>
                </div>
            </div>

            <div className="h-[200px] w-full min-h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                        <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 10, fill: "#9ca3af" }}
                            interval={2} // Show every 3rd label to avoid shift
                        />
                        <YAxis
                            hide={false}
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 10, fill: "#9ca3af" }}
                            tickFormatter={(value) => `$${value}`}
                        />
                        <Tooltip
                            cursor={{ fill: "rgba(255,255,255,0.1)" }}
                            content={({ active, payload }) => {
                                if (active && payload && payload.length) {
                                    const data = payload[0].payload;
                                    return (
                                        <div className="bg-black dark:bg-gray-800 text-white text-xs rounded-lg p-2 shadow-xl border border-gray-800 dark:border-gray-700">
                                            <p className="font-semibold mb-1">{data.fullDate}</p>
                                            <div className="flex items-center gap-2">
                                                <span className="text-lg">{data.moodIcon}</span>
                                                <span>${data.amount.toFixed(2)}</span>
                                            </div>
                                            <p className="text-gray-400 mt-1">{data.moodLabel}</p>
                                        </div>
                                    );
                                }
                                return null;
                            }}
                        />
                        <Bar dataKey="amount" radius={[4, 4, 4, 4]} maxBarSize={40}>
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.moodColor} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}

// Reuse color helper (could move to utils)
function getColorValue(mood: string) {
    switch (mood) {
        case 'Happy': return '#34C759';
        case 'Stressed': return '#FF3B30';
        case 'Bored': return '#5856D6';
        case 'Impulsive': return '#FF9500';
        case 'Calm': return '#007AFF';
        default: return '#e5e7eb';
    }
}

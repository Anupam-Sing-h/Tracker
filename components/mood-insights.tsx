"use client";

import { useExpenses } from "@/context/expense-context";
import { MOOD_CONFIG, MOODS } from "@/types/expense";
import { Card } from "./ui/card";
import { motion } from "framer-motion";

export function MoodInsights() {
    const { moodStats, expenses } = useExpenses();

    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

    if (totalSpent === 0) return null;

    // Calculate percentages and sort by highest spend
    const sortedStats = MOODS
        .map(mood => ({
            mood,
            amount: moodStats[mood] || 0,
            percentage: totalSpent > 0 ? ((moodStats[mood] || 0) / totalSpent) * 100 : 0
        }))
        .filter(stat => stat.amount > 0)
        .sort((a, b) => b.amount - a.amount);

    return (
        <Card className="mb-6">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-4">
                Mood Insights
            </h3>
            <div className="space-y-4">
                {sortedStats.map((stat) => {
                    const config = MOOD_CONFIG[stat.mood];
                    return (
                        <div key={stat.mood}>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200">
                                    <span>{config.icon}</span> {config.label}
                                </span>
                                <span className="text-gray-500 dark:text-gray-400">
                                    ${stat.amount.toFixed(0)} <span className="text-xs text-gray-400 dark:text-gray-500">({stat.percentage.toFixed(0)}%)</span>
                                </span>
                            </div>
                            <div className="h-2 w-full bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${stat.percentage}%` }}
                                    transition={{ duration: 1, ease: "easeOut" }}
                                    className={`h-full rounded-full ${config.color.replace('bg-', 'bg-')}`} // Ensuring color class works
                                    style={{ backgroundColor: getColorValue(stat.mood) }} // Fallback/Direct color if class fails
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
}

// Helper to get hex/rgb values if tailwind classes are tricky with dynamic interpolation
function getColorValue(mood: string) {
    switch (mood) {
        case 'Happy': return '#34C759';
        case 'Stressed': return '#FF3B30';
        case 'Bored': return '#5856D6';
        case 'Impulsive': return '#FF9500';
        case 'Calm': return '#007AFF';
        default: return '#9ca3af';
    }
}

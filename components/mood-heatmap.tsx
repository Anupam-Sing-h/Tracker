"use client";

import { useExpenses } from "@/context/expense-context";
import { MOOD_CONFIG, Mood } from "@/types/expense";
import { eachDayOfInterval, format, isSameDay, subDays } from "date-fns";
import { useMemo } from "react";
import { Card } from "./ui/card";

export function MoodHeatmap() {
    const { expenses } = useExpenses();

    // Generate last ~4 months (approx 120 days)
    const heatmapData = useMemo(() => {
        const today = new Date();
        const startDate = subDays(today, 119); // 120 days total
        const days = eachDayOfInterval({ start: startDate, end: today });

        return days.map(day => {
            // Find dominant mood for this day
            const dailyExpenses = expenses.filter(e => isSameDay(new Date(e.timestamp), day));

            if (dailyExpenses.length === 0) {
                return { date: day, mood: null };
            }

            const moodCounts = dailyExpenses.reduce((acc, e) => {
                acc[e.mood] = (acc[e.mood] || 0) + e.amount;
                return acc;
            }, {} as Record<string, number>);

            const dominantMood = Object.entries(moodCounts).sort((a: [string, number], b: [string, number]) => b[1] - a[1])[0][0] as Mood;
            return { date: day, mood: dominantMood };
        });
    }, [expenses]);

    return (
        <Card className="p-6 hidden lg:block">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Mood History
                </h3>
                <span className="text-xs text-gray-400">Last 4 Months</span>
            </div>

            {/* Grid Container */}
            <div className="flex flex-wrap gap-1">
                {heatmapData.map((data, i) => {
                    const config = data.mood ? MOOD_CONFIG[data.mood] : null;
                    const formattedDate = format(data.date, "MMM d, yyyy");
                    const moodLabel = data.mood || "No Activity";

                    // Extract base color class (e.g., 'bg-green-100')
                    // This is a bit hacky with the current config string, ideally we'd separate bg color in config
                    // Assuming config.color is "bg-X-100 text-X-600"
                    const bgClass = config ? config.color.split(" ")[0] : "bg-gray-100";

                    // Enhance: for the heatmap, we might want deeper colors
                    // But sticking to theme for consistency

                    return (
                        <div
                            key={i}
                            className={`w-3 h-3 rounded-[2px] transition-all hover:scale-125 cursor-help ${bgClass} ${!data.mood ? 'opacity-50' : ''}`}
                            title={`${formattedDate}: ${moodLabel}`}
                        />
                    );
                })}
            </div>

            {/* Legend */}
            <div className="flex gap-4 mt-4 pt-4 border-t border-gray-100 text-xs text-gray-400">
                <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-gray-100 rounded-[2px] opacity-50" /> No Data
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-green-100 rounded-[2px]" /> Happy
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-red-100 rounded-[2px]" /> Stressed
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-blue-100 rounded-[2px]" /> Calm
                </div>
            </div>
        </Card>
    );
}

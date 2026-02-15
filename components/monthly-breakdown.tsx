"use client";

import { useExpenses } from "@/context/expense-context";
import { CATEGORY_CONFIG, Category } from "@/types/expense";
import { endOfMonth, isSameMonth, startOfMonth } from "date-fns";
import { useMemo, useState } from "react";
import { Card } from "./ui/card";
import { ChevronDown, ChevronUp, PieChart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function MonthlyBreakdown() {
    const { expenses, selectedDate } = useExpenses();
    const [isOpen, setIsOpen] = useState(false);

    const breakdown = useMemo(() => {
        const monthlyExpenses = expenses.filter(e => isSameMonth(new Date(e.timestamp), selectedDate));

        const totals: Record<string, number> = {};
        let totalMonthSpend = 0;

        monthlyExpenses.forEach(e => {
            const cat = e.category || 'Other';
            totals[cat] = (totals[cat] || 0) + e.amount;
            totalMonthSpend += e.amount;
        });

        // Convert to array and sort by amount desc
        return Object.entries(totals)
            .map(([cat, amount]) => ({
                category: cat as Category,
                amount,
                percentage: totalMonthSpend > 0 ? (amount / totalMonthSpend) * 100 : 0
            }))
            .sort((a, b) => b.amount - a.amount);

    }, [expenses, selectedDate]);

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="w-full flex items-center justify-between p-4 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl hover:bg-gray-50 dark:hover:bg-white/10 transition-all group"
            >
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-300 flex items-center justify-center">
                        <PieChart className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                        <p className="font-semibold text-gray-900 dark:text-white">Monthly Breakdown</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">View category spend</p>
                    </div>
                </div>
                <ChevronDown className="w-5 h-5 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-200 transition-colors" />
            </button>
        );
    }

    return (
        <Card className="p-0 overflow-hidden">
            <button
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-between p-4 border-b border-gray-100 dark:border-white/10 bg-gray-50/50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
            >
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-300 flex items-center justify-center">
                        <PieChart className="w-4 h-4" />
                    </div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">Monthly Breakdown</p>
                </div>
                <ChevronUp className="w-4 h-4 text-gray-400" />
            </button>

            <div className="p-4 space-y-4">
                {breakdown.length === 0 ? (
                    <p className="text-center text-sm text-gray-400 py-4">No expenses this month.</p>
                ) : (
                    breakdown.map((item) => {
                        const config = CATEGORY_CONFIG[item.category] || CATEGORY_CONFIG['Other'];

                        return (
                            <div key={item.category} className="space-y-1.5">
                                <div className="flex justify-between text-sm">
                                    <span className="flex items-center gap-2 font-medium text-gray-700 dark:text-gray-200">
                                        <span>{config.icon}</span> {item.category}
                                    </span>
                                    <span className="font-semibold text-gray-900 dark:text-white">
                                        ${item.amount.toFixed(2)}
                                    </span>
                                </div>
                                <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full ${config.color.split(' ')[0].replace('bg-', 'bg-')}`} // Hack to reuse bg color, better to have clean config
                                        style={{ width: `${item.percentage}%`, backgroundColor: 'currentColor' }} // Fallback if class fails, but ideally we match the category color
                                    >
                                        {/* Using inline style for dynamic width, color handled by class if possible, or we need to extract hex */}
                                        {/* Let's rely on a simpler approach: use a generic blue bar or map category to specific bar colors */}
                                        <div className={`h-full w-full ${getBarColor(item.category)}`} />
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </Card>
    );
}

function getBarColor(cat: string) {
    switch (cat) {
        case 'Food': return 'bg-yellow-400';
        case 'Transport': return 'bg-blue-400';
        case 'Entertainment': return 'bg-pink-400';
        case 'Shopping': return 'bg-indigo-400';
        case 'Bills': return 'bg-gray-400';
        default: return 'bg-green-400';
    }
}

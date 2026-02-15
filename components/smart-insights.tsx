"use client";

import { useExpenses } from "@/context/expense-context";
import { MOOD_CONFIG, Mood, Category, CATEGORY_CONFIG } from "@/types/expense";
import { Lightbulb, TrendingUp, AlertCircle, PieChart } from "lucide-react";
import { useMemo } from "react";

type InsightType = 'warning' | 'good' | 'info' | 'neutral';

interface Insight {
    type: InsightType;
    text: string;
    icon: React.ReactNode;
    className: string;
    score: number; // To rank relevance
}

export function SmartInsights() {
    const { expenses } = useExpenses();

    const insight = useMemo(() => {
        if (expenses.length < 3) return null;

        const insights: Insight[] = [];

        // --- Data Aggregation ---
        const moodTotals: Record<string, number> = {};
        const categoryTotals: Record<string, number> = {};
        const moodCategoryTotals: Record<string, Record<string, number>> = {};
        let totalSpend = 0;

        expenses.forEach(e => {
            totalSpend += e.amount;

            // Mood Totals
            moodTotals[e.mood] = (moodTotals[e.mood] || 0) + e.amount;

            // Category Totals
            const cat = e.category || 'Other';
            categoryTotals[cat] = (categoryTotals[cat] || 0) + e.amount;

            // Intersection
            if (!moodCategoryTotals[e.mood]) moodCategoryTotals[e.mood] = {};
            moodCategoryTotals[e.mood][cat] = (moodCategoryTotals[e.mood][cat] || 0) + e.amount;
        });

        // --- Analysis 1: Dominant Mood ---
        const sortedMoods = Object.entries(moodTotals).sort(([, a], [, b]) => b - a);
        const topMood = sortedMoods[0];
        if (topMood) {
            const moodName = topMood[0] as Mood;
            const percent = (topMood[1] / totalSpend) * 100;

            if (moodName === 'Stressed' || moodName === 'Impulsive') {
                insights.push({
                    type: 'warning',
                    text: `Be mindful: ${percent.toFixed(0)}% of your spending happens when you are ${moodName}.`,
                    icon: <AlertCircle className="w-5 h-5 text-red-600" />,
                    className: 'bg-red-50 border-red-100 text-red-900 dark:bg-red-900/10 dark:border-red-900/20 dark:text-red-300',
                    score: topMood[1] * 1.5 // High priority for negative moods
                });
            } else if (moodName === 'Happy' && percent > 50) {
                insights.push({
                    type: 'good',
                    text: `You're living your best life! Most of your spending is when you're Happy.`,
                    icon: <TrendingUp className="w-5 h-5 text-green-600" />,
                    className: 'bg-green-50 border-green-100 text-green-900 dark:bg-green-900/10 dark:border-green-900/20 dark:text-green-300',
                    score: topMood[1]
                });
            }
        }

        // --- Analysis 2: Dominant Category ---
        const sortedCategories = Object.entries(categoryTotals).sort(([, a], [, b]) => b - a);
        const topCategory = sortedCategories[0];
        if (topCategory) {
            const catName = topCategory[0] as Category;
            const percent = (topCategory[1] / totalSpend) * 100;

            // Only show if significant (> 40%)
            if (percent > 40) {
                insights.push({
                    type: 'info',
                    text: `Big spender! ${catName} accounts for ${percent.toFixed(0)}% of your total expenses.`,
                    icon: <PieChart className="w-5 h-5 text-blue-600" />,
                    className: 'bg-blue-50 border-blue-100 text-blue-900 dark:bg-blue-900/10 dark:border-blue-900/20 dark:text-blue-300',
                    score: topCategory[1] * 0.8
                });
            }
        }

        // --- Analysis 3: Mood + Category Intersection ---
        // "When you are Stressed, you spend mostly on Food"
        Object.entries(moodCategoryTotals).forEach(([mood, cats]) => {
            const sortedCats = Object.entries(cats).sort(([, a], [, b]) => b - a);
            const topCat = sortedCats[0];

            if (topCat) {
                const moodTotal = moodTotals[mood];
                const catPercent = (topCat[1] / moodTotal) * 100;

                // If > 60% of that mood's spend is one category
                if (catPercent > 60 && moodTotal > (totalSpend * 0.1)) {
                    insights.push({
                        type: 'neutral',
                        text: `Pattern detected: When you feel ${mood}, you mostly spend on ${topCat[0]}.`,
                        icon: <Lightbulb className="w-5 h-5 text-purple-600" />,
                        className: 'bg-purple-50 border-purple-100 text-purple-900 dark:bg-purple-900/10 dark:border-purple-900/20 dark:text-purple-300',
                        score: topCat[1] * 1.2 // High relevance for specific patterns
                    });
                }
            }
        });

        // Fallback if no specific insights
        if (insights.length === 0) {
            return {
                type: 'neutral',
                text: `Keep tracking to unlock more insights about your spending habits.`,
                icon: <Lightbulb className="w-5 h-5 text-gray-500" />,
                className: 'bg-gray-50 border-gray-100 text-gray-700 dark:bg-white/5 dark:border-white/10 dark:text-gray-300',
                score: 0
            };
        }

        // Return the highest scored insight
        return insights.sort((a, b) => b.score - a.score)[0];

    }, [expenses]);

    if (!insight) return null;

    return (
        <div className={`p-4 rounded-xl border ${insight.className} flex items-start gap-4 transition-all hover:shadow-sm mb-6`}>
            <div className="mt-0.5 shrink-0 bg-white p-2 rounded-full shadow-sm border border-black/5">
                {insight.icon}
            </div>
            <div>
                <h4 className="text-xs font-bold uppercase tracking-wider opacity-60 mb-1">Smart Insight</h4>
                <p className="text-sm font-medium leading-relaxed">
                    {insight.text}
                </p>
            </div>
        </div>
    );
}

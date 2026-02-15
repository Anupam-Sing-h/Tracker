"use client";

import { useExpenses } from "@/context/expense-context";
import { MOOD_CONFIG } from "@/types/expense";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "./ui/card";

import { ThemeToggle } from "./theme-toggle";

export function DashboardHeader() {
    const { totalSpentSelectedDate, currentVibe } = useExpenses();
    const vibe = currentVibe !== 'Neutral' ? MOOD_CONFIG[currentVibe] : null;

    return (
        <Card className="mb-6 relative overflow-hidden ring-1 ring-black/5 dark:ring-white/10">
            <div className="relative z-10">
                <div className="flex justify-between items-start mb-1">
                    <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                        Total Spent Today
                    </h2>
                    <ThemeToggle />
                </div>
                <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-semibold tracking-tight text-gray-900 dark:text-white">
                        ${totalSpentSelectedDate.toFixed(2)}
                    </span>
                </div>

                <div className="mt-6 flex items-center justify-between">
                    <div>
                        <p className="text-xs text-gray-400 font-medium mb-1">Current Vibe</p>
                        <div className="flex items-center gap-2">
                            <AnimatePresence mode="wait">
                                {vibe ? (
                                    <motion.div
                                        key={vibe.label}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        className="flex items-center gap-2"
                                    >
                                        <span className="text-2xl" role="img" aria-label={vibe.label}>
                                            {vibe.icon}
                                        </span>
                                        <span className={`text-sm font-semibold px-2 py-1 rounded-full ${vibe.color} bg-opacity-20 text-gray-900 dark:text-gray-100`}>
                                            {vibe.label}
                                        </span>
                                    </motion.div>
                                ) : (
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-sm text-gray-400 italic"
                                    >
                                        No data yet...
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

            {/* Decorative gradient blob */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full blur-2xl opacity-60 pointer-events-none" />
        </Card>
    );
}

"use client";

import { useState } from "react";
import { useExpenses } from "@/context/expense-context";
import { MOOD_CONFIG, Expense, CATEGORY_CONFIG } from "@/types/expense";
import { useSound } from "@/hooks/use-sound";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "./ui/card";
import { Pencil, Trash2 } from "lucide-react";
import { ExpenseModal } from "./expense-modal";
import { format } from "date-fns";

export function TransactionList() {
    const { filteredExpenses, deleteExpense, selectedDate, totalSpentSelectedDate } = useExpenses();
    const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
    const { playSound } = useSound();

    const formattedDate = format(selectedDate, "EEEE, MMMM do");

    // Sort by time (newest first)
    const sortedExpenses = [...filteredExpenses].sort((a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    const handleDelete = (id: string) => {
        playSound('delete');
        deleteExpense(id);
    };

    if (sortedExpenses.length === 0) {
        return (
            <div className="space-y-4">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide px-1">
                    {formattedDate}
                </h3>
                <Card className="flex flex-col items-center justify-center py-12 text-center bg-gray-50 border-dashed border-2 border-gray-200 shadow-none">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-xl mb-3 opacity-50">
                        📅
                    </div>
                    <p className="text-gray-400 font-medium">No expenses for this day</p>
                </Card>
            </div>
        );
    }

    return (
        <>
            <div className="space-y-4">
                <div className="flex justify-between items-baseline px-1">
                    <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                        {formattedDate}
                    </h3>
                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                        Total: ${totalSpentSelectedDate.toFixed(2)}
                    </span>
                </div>

                <ul className="space-y-3">
                    <AnimatePresence initial={false}>
                        {sortedExpenses.map((expense) => {
                            const mood = MOOD_CONFIG[expense.mood];
                            const categoryKey = expense.category && CATEGORY_CONFIG[expense.category] ? expense.category : 'Other';
                            const category = CATEGORY_CONFIG[categoryKey];

                            return (
                                <motion.li
                                    key={expense.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                                    layout
                                    className="group relative"
                                    onMouseEnter={() => playSound('hover')}
                                >
                                    <Card className="flex items-center justify-between p-4 py-3 transition-all hover:shadow-md hover:scale-[1.005] duration-200 cursor-default dark:hover:bg-white/5">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${mood.color} bg-opacity-15 relative`}>
                                                {mood.icon}
                                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center border border-gray-100 dark:border-gray-700 text-[10px]" title={expense.category}>
                                                    {category.icon}
                                                </div>
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-gray-100">{expense.description}</p>
                                                <p className="text-xs text-gray-400 flex gap-1">
                                                    <span>{format(new Date(expense.timestamp), "h:mm a")}</span>
                                                    <span>•</span>
                                                    <span>{expense.category || 'Other'}</span>
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">

                                            {/* Price always visible */}
                                            <p className={`font-semibold transition-opacity duration-200 group-hover:opacity-0 sm:group-hover:opacity-100 ${mood.color && expense.mood === 'Stressed' ? 'text-red-600 dark:text-red-400' : 'text-gray-900 dark:text-gray-100'}`}>
                                                -${expense.amount.toFixed(2)}
                                            </p>

                                            {/* Actions - overlaid on mobile or next to price on desktop */}
                                            <div className="absolute right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80 dark:bg-black/80 backdrop-blur-sm pl-2 rounded-l-lg">
                                                <button
                                                    onClick={() => setEditingExpense(expense)}
                                                    className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-full transition-colors"
                                                    title="Edit"
                                                >
                                                    <Pencil className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(expense.id)}
                                                    className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    </Card>
                                </motion.li>
                            );
                        })}
                    </AnimatePresence>
                </ul>
            </div>

            <ExpenseModal
                isOpen={!!editingExpense}
                onClose={() => setEditingExpense(null)}
                initialData={editingExpense}
            />
        </>
    );
}

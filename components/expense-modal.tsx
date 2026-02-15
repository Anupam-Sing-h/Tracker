"use client";

import { useEffect, useState } from "react";
import { useExpenses } from "@/context/expense-context";
import { useSound } from "@/hooks/use-sound";
import { MOODS, MOOD_CONFIG, Mood, Expense, CATEGORIES, CATEGORY_CONFIG, Category } from "@/types/expense";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Save, Calendar, Clock, Tag } from "lucide-react";
import { Card } from "./ui/card";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface ExpenseModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialData?: Expense | null;
}

export function ExpenseModal({ isOpen, onClose, initialData }: ExpenseModalProps) {
    const [amount, setAmount] = useState("");
    const [description, setDescription] = useState("");
    const [mood, setMood] = useState<Mood | null>(null);
    const [category, setCategory] = useState<Category>('Other');

    const [date, setDate] = useState("");
    const [time, setTime] = useState("");

    const { addExpense, editExpense } = useExpenses();
    const { playSound } = useSound();

    // Populate form or reset
    useEffect(() => {
        if (initialData) {
            setAmount(initialData.amount.toString());
            setDescription(initialData.description);
            setMood(initialData.mood);
            setCategory(initialData.category || 'Other');

            const expenseDate = new Date(initialData.timestamp);
            setDate(format(expenseDate, "yyyy-MM-dd"));
            setTime(format(expenseDate, "HH:mm"));
        } else {
            const now = new Date();
            setAmount("");
            setDescription("");
            setMood(null);
            setCategory('Other');
            setDate(format(now, "yyyy-MM-dd"));
            setTime(format(now, "HH:mm"));
        }
    }, [initialData, isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || !description || !mood || !date || !time) return;

        const timestamp = new Date(`${date}T${time}`).toISOString();
        playSound('success');

        if (initialData) {
            editExpense(initialData.id, {
                amount: parseFloat(amount),
                description,
                mood,
                category,
                timestamp,
            });
        } else {
            addExpense(parseFloat(amount), description, mood, category, timestamp);
        }

        onClose();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center px-4 pb-6 sm:pb-0 pointer-events-none">

                {/* Backdrop */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto"
                    onClick={onClose}
                />

                {/* Modal Content */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-sm z-50 pointer-events-auto max-h-[90vh] flex flex-col"
                >
                    <Card className="bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md shadow-2xl border-none overflow-hidden flex flex-col">

                        {/* Header */}
                        <div className="relative p-4 pb-2 text-center">
                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors p-1"
                            >
                                <X className="w-5 h-5" />
                            </button>
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                                {initialData ? 'Edit Expense' : 'Add Expense'}
                            </h2>
                        </div>

                        <form onSubmit={handleSubmit} className="p-4 space-y-4 overflow-y-auto hide-scrollbar">

                            {/* Amount */}
                            <div>
                                <label className="block text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-2">
                                    Amount
                                </label>
                                <div className="relative group">
                                    <span className="absolute left-0 top-1/2 -translate-y-1/2 text-2xl font-medium text-gray-300 dark:text-gray-600 group-focus-within:text-black dark:group-focus-within:text-white transition-colors">$</span>
                                    <input
                                        type="number"
                                        placeholder="0.00"
                                        value={amount}
                                        onChange={(e) => setAmount(e.target.value)}
                                        className="w-full pl-6 py-2 text-4xl font-bold text-gray-900 dark:text-white border-none focus:ring-0 focus:outline-none placeholder:text-gray-200 dark:placeholder:text-gray-700 bg-transparent"
                                        autoFocus={!initialData}
                                    />
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                                    Description
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g. Coffee, Taxi..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-50 dark:bg-white/5 rounded-xl border border-transparent focus:bg-white dark:focus:bg-white/10 focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 outline-none font-medium text-gray-800 dark:text-gray-100 text-sm placeholder:text-gray-400 dark:placeholder:text-gray-600"
                                />
                            </div>

                            {/* Date & Time */}
                            <div className="flex gap-3">
                                <div className="flex-1">
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Date</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <input
                                            type="date"
                                            value={date}
                                            onChange={(e) => setDate(e.target.value)}
                                            className="w-full pl-9 pr-3 py-3 bg-gray-50 dark:bg-white/5 rounded-xl border border-transparent focus:bg-white dark:focus:bg-white/10 focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 outline-none font-medium text-gray-800 dark:text-gray-100 text-sm dark:calendar-invert"
                                        />
                                    </div>
                                </div>
                                <div className="w-1/3">
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Time</label>
                                    <div className="relative">
                                        <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <input
                                            type="time"
                                            value={time}
                                            onChange={(e) => setTime(e.target.value)}
                                            className="w-full pl-9 pr-2 py-3 bg-gray-50 dark:bg-white/5 rounded-xl border border-transparent focus:bg-white dark:focus:bg-white/10 focus:ring-2 focus:ring-black/5 dark:focus:ring-white/10 outline-none font-medium text-gray-800 dark:text-gray-100 text-sm dark:calendar-invert"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Category */}
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Category</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {CATEGORIES.map((cat) => (
                                        <button
                                            key={cat}
                                            type="button"
                                            onClick={() => { setCategory(cat); playSound('pop'); }}
                                            className={cn(
                                                "flex items-center gap-2 p-2 rounded-lg text-xs font-medium transition-all border",
                                                category === cat
                                                    ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                                                    : "bg-white text-gray-600 border-gray-100 hover:border-gray-200 dark:bg-white/5 dark:text-gray-400 dark:border-white/5 dark:hover:border-white/20"
                                            )}
                                        >
                                            <span>{CATEGORY_CONFIG[cat].icon}</span>
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Mood */}
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Mood</label>
                                <div className="grid grid-cols-5 gap-2">
                                    {MOODS.map((m) => (
                                        <button
                                            key={m}
                                            type="button"
                                            onClick={() => { setMood(m); playSound('pop'); }}
                                            className={cn(
                                                "flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-200",
                                                mood === m
                                                    ? "bg-black text-white scale-110 shadow-lg dark:bg-white dark:text-black"
                                                    : "bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:bg-white/5 dark:text-gray-500 dark:hover:bg-white/10 dark:hover:text-gray-300"
                                            )}
                                        >
                                            <span className="text-xl">{MOOD_CONFIG[m].icon}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={!amount || !description || !mood || !date}
                                className="w-full py-4 bg-black text-white rounded-xl font-bold text-lg hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-black/10 dark:shadow-white/5 flex items-center justify-center gap-2 mt-2"
                            >
                                {initialData ? <Save className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                                {initialData ? 'Save Changes' : 'Add Expense'}
                            </button>
                        </form>
                    </Card>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}

"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Expense, Mood, Category } from '@/types/expense';
import { isSameDay } from 'date-fns';

interface ExpenseContextType {
    expenses: Expense[];
    filteredExpenses: Expense[];
    selectedDate: Date;
    setSelectedDate: (date: Date) => void;
    addExpense: (amount: number, description: string, mood: Mood, category: Category, timestamp?: string) => void;
    editExpense: (id: string, updates: Partial<Expense>) => void;
    deleteExpense: (id: string) => void;
    importExpenses: (data: Expense[]) => void;
    totalSpentSelectedDate: number;
    currentVibe: Mood | 'Neutral';
    moodStats: Record<Mood, number>;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export function ExpenseProvider({ children }: { children: React.ReactNode }) {
    const [expenses, setExpenses] = useState<Expense[]>([]);
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from LocalStorage
    useEffect(() => {
        const stored = localStorage.getItem('sentiment-expenses');
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                // Migration: Ensure all expenses have a category
                const migrated = parsed.map((e: any) => ({
                    ...e,
                    category: e.category || 'Other'
                }));
                setExpenses(migrated);
            } catch (e) {
                console.error("Failed to parse expenses", e);
            }
        }
        setIsLoaded(true);
    }, []);

    // Save to LocalStorage
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem('sentiment-expenses', JSON.stringify(expenses));
        }
    }, [expenses, isLoaded]);

    const addExpense = (amount: number, description: string, mood: Mood, category: Category, timestamp?: string) => {
        const newExpense: Expense = {
            id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2) + Date.now().toString(36),
            amount,
            description,
            mood,
            category,
            timestamp: timestamp || new Date().toISOString(),
        };
        setExpenses((prev) => [newExpense, ...prev]);
    };

    const editExpense = (id: string, updates: Partial<Expense>) => {
        setExpenses((prev) =>
            prev.map((e) => (e.id === id ? { ...e, ...updates } : e))
        );
    };

    const deleteExpense = (id: string) => {
        setExpenses((prev) => prev.filter((e) => e.id !== id));
    };

    const importExpenses = (data: Expense[]) => {
        setExpenses(data);
    };

    // Derived State based on Selected Date
    const filteredExpenses = expenses.filter((e) => isSameDay(new Date(e.timestamp), selectedDate));

    const totalSpentSelectedDate = filteredExpenses.reduce((sum, e) => sum + e.amount, 0);

    const moodStats = filteredExpenses.reduce((acc, e) => {
        acc[e.mood] = (acc[e.mood] || 0) + e.amount;
        return acc;
    }, {} as Record<Mood, number>);

    const currentVibe: Mood | 'Neutral' = (() => {
        if (filteredExpenses.length === 0) return 'Neutral';
        // Logic: dominant mood is the one with highest SPEND, not count
        const sortedMoods = Object.entries(moodStats).sort(([, a], [, b]) => b - a);
        return sortedMoods.length > 0 ? (sortedMoods[0][0] as Mood) : 'Neutral';
    })();

    return (
        <ExpenseContext.Provider
            value={{
                expenses,
                filteredExpenses,
                selectedDate,
                setSelectedDate,
                addExpense,
                editExpense,
                deleteExpense,
                importExpenses,
                totalSpentSelectedDate,
                currentVibe,
                moodStats,
            }}
        >
            {children}
        </ExpenseContext.Provider>
    );
}

export function useExpenses() {
    const context = useContext(ExpenseContext);
    if (context === undefined) {
        throw new Error('useExpenses must be used within an ExpenseProvider');
    }
    return context;
}

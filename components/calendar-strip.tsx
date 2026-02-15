"use client";

import { useExpenses } from "@/context/expense-context";
import { addDays, format, isSameDay, startOfWeek, subDays } from "date-fns";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Card } from "./ui/card";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
// import { DayPicker } from "react-day-picker"; // Will implement full calendar modal later if needed

export function CalendarStrip() {
    const { selectedDate, setSelectedDate } = useExpenses();
    const [days, setDays] = useState<Date[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Generate a range of days (e.g., past 30 days + next 7 days)
    useEffect(() => {
        const today = new Date();
        const tempDays = [];
        for (let i = 14; i >= -7; i--) { // 14 days back, 7 days forward
            tempDays.push(subDays(today, i));
        }
        setDays(tempDays);
    }, []);

    // Scroll to selected date when it changes
    useEffect(() => {
        if (selectedDate && scrollRef.current) {
            const dateId = format(selectedDate, 'yyyy-MM-dd');
            const element = document.getElementById(`date-${dateId}`);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedDate, days.length]);

    const handleSelect = (date: Date) => {
        setSelectedDate(date);
    };

    return (
        <div className="mb-6">
            <div className="flex items-center justify-between mb-2 px-1">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    {format(selectedDate, "MMMM yyyy")}
                </h3>
                <button
                    onClick={() => setSelectedDate(new Date())}
                    className="text-xs font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                >
                    Jump to Today
                </button>
            </div>

            <div
                ref={scrollRef}
                className="flex gap-2 overflow-x-auto pb-4 snap-x hide-scrollbar mask-gradient px-1"
            >
                {days.map((date) => {
                    const isSelected = isSameDay(date, selectedDate);
                    const isToday = isSameDay(date, new Date());
                    const dateId = format(date, 'yyyy-MM-dd');

                    return (
                        <motion.button
                            key={date.toISOString()}
                            id={`date-${dateId}`}
                            onClick={() => handleSelect(date)}
                            whileTap={{ scale: 0.95 }}
                            className={`flex-shrink-0 flex flex-col items-center justify-center w-14 h-20 rounded-2xl border transition-all snap-center ${isSelected
                                ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white shadow-lg scale-105 z-10"
                                : "bg-white text-gray-500 border-transparent hover:bg-gray-100 dark:bg-white/5 dark:text-gray-400 dark:hover:bg-white/10"
                                }`}
                        >
                            <span className="text-xs font-medium mb-1 opacity-80">
                                {format(date, "EEE")}
                            </span>
                            <span className={`text-xl font-bold ${isToday && !isSelected ? "text-blue-600" : ""}`}>
                                {format(date, "d")}
                            </span>
                            {isToday && (
                                <span className={`mt-1 w-1 h-1 rounded-full ${isSelected ? "bg-white" : "bg-blue-600"}`} />
                            )}
                        </motion.button>
                    );
                })}
            </div>
        </div>
    );
}

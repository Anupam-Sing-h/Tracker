"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import { ExpenseModal } from "./expense-modal";
import { Card } from "./ui/card";

export function DesktopAddExpense() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <Card className="p-1 mb-6 border-dashed border-2 border-gray-200 dark:border-white/20 hover:border-gray-300 dark:hover:border-white/40 transition-all bg-transparent dark:bg-white/5 shadow-none">
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsOpen(true)}
                    className="w-full py-4 flex flex-col items-center justify-center gap-2 text-gray-400 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-500 dark:text-white">
                        <Plus className="w-5 h-5" />
                    </div>
                    <span className="font-medium text-sm">Add New Expense</span>
                </motion.button>
            </Card>

            <ExpenseModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
            />
        </>
    );
}

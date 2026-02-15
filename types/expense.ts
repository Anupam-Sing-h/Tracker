export type Mood = 'Happy' | 'Stressed' | 'Bored' | 'Impulsive' | 'Calm';
export type Category = 'Food' | 'Transport' | 'Entertainment' | 'Shopping' | 'Bills' | 'Other';

export interface Expense {
    id: string;
    amount: number;
    description: string;
    mood: Mood;
    category: Category;
    timestamp: string; // ISO String
}

export const MOODS: Mood[] = ['Happy', 'Stressed', 'Bored', 'Impulsive', 'Calm'];
export const CATEGORIES: Category[] = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Bills', 'Other'];

export const MOOD_CONFIG: Record<Mood, { icon: string; color: string; label: string }> = {
    Happy: { icon: '😊', color: 'bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-300', label: 'Happy' },
    Stressed: { icon: '😫', color: 'bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-300', label: 'Stressed' },
    Bored: { icon: '😐', color: 'bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-300', label: 'Bored' },
    Impulsive: { icon: '💸', color: 'bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-300', label: 'Impulsive' },
    Calm: { icon: '😌', color: 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300', label: 'Calm' },
};

export const CATEGORY_CONFIG: Record<Category, { icon: string; color: string }> = {
    Food: { icon: '🍔', color: 'bg-yellow-100 text-yellow-600 dark:bg-yellow-500/20 dark:text-yellow-300' },
    Transport: { icon: '🚕', color: 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300' },
    Entertainment: { icon: '🎬', color: 'bg-pink-100 text-pink-600 dark:bg-pink-500/20 dark:text-pink-300' },
    Shopping: { icon: '🛍️', color: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300' },
    Bills: { icon: '📄', color: 'bg-gray-100 text-gray-600 dark:bg-gray-500/20 dark:text-gray-300' },
    Other: { icon: '📦', color: 'bg-gray-100 text-gray-600 dark:bg-gray-500/20 dark:text-gray-300' },
};

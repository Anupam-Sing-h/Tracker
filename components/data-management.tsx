"use client";

import { useExpenses } from "@/context/expense-context";
import { Download, Upload, AlertTriangle, FileJson, CheckCircle2 } from "lucide-react";
import { useRef, useState } from "react";
import { Card } from "./ui/card";

export function DataManagement() {
    const { expenses, importExpenses } = useExpenses();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState("");

    const handleExport = () => {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(expenses, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", `sentiment-spend-backup-${new Date().toISOString().split('T')[0]}.json`);
        document.body.appendChild(downloadAnchorNode); // required for firefox
        downloadAnchorNode.click();
        downloadAnchorNode.remove();

        setStatus('success');
        setMessage("Export started!");
        setTimeout(() => setStatus('idle'), 3000);
    };

    const handleImportClick = () => {
        if (window.confirm("⚠️ WARNING: Importing will REPLACE your current data. This action cannot be undone.\n\nDo you want to continue?")) {
            fileInputRef.current?.click();
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const json = JSON.parse(event.target?.result as string);
                if (Array.isArray(json) && (json.length === 0 || (json[0].id && json[0].amount))) {
                    importExpenses(json);
                    setStatus('success');
                    setMessage(`Successfully imported ${json.length} expenses.`);
                } else {
                    throw new Error("Invalid format");
                }
            } catch (err) {
                console.error(err);
                setStatus('error');
                setMessage("Invalid backup file.");
            }
            // Reset input
            if (fileInputRef.current) fileInputRef.current.value = "";
            setTimeout(() => setStatus('idle'), 3000);
        };
        reader.readAsText(file);
    };

    return (
        <Card className="p-5 mt-6 border-dashed border-2 border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-white/5">
            <h3 className="text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-4 flex items-center gap-2">
                <FileJson className="w-4 h-4" />
                Data Backup
            </h3>

            <div className="grid grid-cols-2 gap-3">
                <button
                    onClick={handleExport}
                    className="flex flex-col items-center justify-center p-3 rounded-xl bg-white dark:bg-black/20 border border-gray-200 dark:border-white/10 hover:border-blue-300 dark:hover:border-blue-500/50 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-all group"
                >
                    <Download className="w-5 h-5 text-gray-500 group-hover:text-blue-600 mb-1" />
                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 group-hover:text-blue-700 dark:group-hover:text-blue-400">Export</span>
                </button>

                <button
                    onClick={handleImportClick}
                    className="flex flex-col items-center justify-center p-3 rounded-xl bg-white dark:bg-black/20 border border-gray-200 dark:border-white/10 hover:border-orange-300 dark:hover:border-orange-500/50 hover:bg-orange-50 dark:hover:bg-orange-500/10 transition-all group"
                >
                    <Upload className="w-5 h-5 text-gray-500 group-hover:text-orange-600 mb-1" />
                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 group-hover:text-orange-700 dark:group-hover:text-orange-400">Import</span>
                </button>
            </div>

            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".json"
                className="hidden"
            />

            {status !== 'idle' && (
                <div className={`mt-3 text-xs font-medium flex items-center gap-1.5 ${status === 'success' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {status === 'success' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
                    {message}
                </div>
            )}

            <p className="mt-3 text-[10px] text-gray-400 text-center leading-tight">
                Export saves a JSON file. Import replaces all current data.
            </p>
        </Card>
    );
}

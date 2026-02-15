import { AddExpenseFab } from "@/components/add-expense-fab";
import { CalendarStrip } from "@/components/calendar-strip";
import { DashboardHeader } from "@/components/dashboard-header";
import { DesktopAddExpense } from "@/components/desktop-add-expense";
import { MonthlyChart } from "@/components/monthly-chart";
import { MoodHeatmap } from "@/components/mood-heatmap";
import { MoodInsights } from "@/components/mood-insights";
import { SmartInsights } from "@/components/smart-insights";
import { TransactionList } from "@/components/transaction-list";
import { MonthlyBreakdown } from "@/components/monthly-breakdown";
import { DataManagement } from "@/components/data-management";

import Logo from "@/components/logo";

export default function Home() {
  return (
    <main className="min-h-screen pb-24 lg:pb-8 px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Mobile Header (Hidden on Desktop) */}
        <header className="mb-6 lg:hidden">
          <Logo />
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Track your mood, control your wallet.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* LEFT SIDEBAR (Summary & Insights) */}
          <div className="lg:col-span-3 space-y-6 lg:sticky lg:top-8">
            {/* Desktop Header */}
            <header className="hidden lg:block mb-8">
              <Logo />
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Track your mood, control your wallet.</p>
            </header>

            <DashboardHeader />
            <div className="hidden lg:block">
              <SmartInsights />
            </div>
            <div className="hidden lg:block">
              <MoodInsights />
            </div>

            <div className="hidden lg:block">
              <DataManagement />
            </div>
          </div>

          {/* MAIN FEED (Calendar & Transactions) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="lg:hidden">
              <SmartInsights />
            </div>
            <CalendarStrip />
            <MoodHeatmap />
            <TransactionList />
          </div>

          {/* RIGHT SIDEBAR (Actions & Analytics) */}
          <div className="lg:col-span-3 space-y-6 lg:sticky lg:top-8">
            <div className="hidden lg:block">
              <DesktopAddExpense />
            </div>

            <MonthlyChart />

            <MonthlyBreakdown />

            {/* Mobile Only: Mood Insights at bottom if not desktop */}
            <div className="lg:hidden">
              <MoodInsights />
              <DataManagement />
            </div>
          </div>

        </div>

        {/* Mobile FAB */}
        <AddExpenseFab />
      </div>
    </main>
  );
}

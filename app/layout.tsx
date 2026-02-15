import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ExpenseProvider } from "@/context/expense-context";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Sentiment Spend",
  description: "Mood-indexed expense tracker",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Sentiment Spend",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased min-h-screen relative selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black`}>
        {/* Premium Mesh Gradient Background */}
        {/* Premium Mesh Gradient Background */}
        <div className="fixed inset-0 z-[-1] opacity-60 dark:opacity-30 pointer-events-none">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-200/40 dark:bg-purple-900/40 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-hard-light filter animate-blob" />
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-200/40 dark:bg-blue-900/40 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-hard-light filter animate-blob animation-delay-2000" />
          <div className="absolute -bottom-32 left-20 w-[600px] h-[600px] bg-pink-200/40 dark:bg-pink-900/40 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-hard-light filter animate-blob animation-delay-4000" />
        </div>

        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ExpenseProvider>
            {children}
          </ExpenseProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

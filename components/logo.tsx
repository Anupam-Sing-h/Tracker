"use client";

import Link from 'next/link';
import { useId } from 'react';

const Logo = () => {
    const gradientId = useId();

    return (
        // Wrap everything in Next.js <Link> to make it clickable
        <Link href="/" className="flex items-center gap-2.5 select-none cursor-pointer group">

            {/* The Adaptive Icon */}
            <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
            >
                <path
                    d="M4 16C4 16 7 16 9 16C10.5 16 11.5 13 12.5 10C13.5 7 14.5 22 15.5 25C16.5 28 18 12 19.5 12C21 12 21 14 22.5 15C24 16 25 16 25 16"
                    stroke={`url(#${gradientId})`}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M25 12L28 16L25 20"
                    stroke={`url(#${gradientId})`}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M28 16H22"
                    stroke={`url(#${gradientId})`}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M25 11V10"
                    stroke={`url(#${gradientId})`}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M25 22V21"
                    stroke={`url(#${gradientId})`}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <defs>
                    <linearGradient
                        id={gradientId}
                        x1="4"
                        y1="16"
                        x2="28"
                        y2="16"
                        gradientUnits="userSpaceOnUse"
                    >
                        {/* Matches your global CSS variables */}
                        <stop stopColor="#007AFF" />
                        <stop offset="1" stopColor="#34C759" />
                    </linearGradient>
                </defs>
            </svg>

            {/* The Adaptive Text */}
            <span className="text-2xl font-bold tracking-tight text-[var(--foreground)] transition-colors duration-300 group-hover:opacity-80">
                Sentifi
            </span>
        </Link>
    );
};

export default Logo;

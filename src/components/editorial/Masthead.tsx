"use client";

import Link from "next/link";
import { Newspaper } from "lucide-react";

export default function Masthead() {
  return (
    <header className="border-b-4 border-foreground bg-background/95 backdrop-blur-sm sticky top-0 z-50 paper-texture">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <Newspaper className="w-8 h-8 transition-transform group-hover:scale-110" />
            <div>
              <h1 className="text-3xl font-bold editorial-serif tracking-tight">
                VERIQUANT
              </h1>
              <p className="text-xs byline text-muted-foreground">
                Truth through Technology
              </p>
            </div>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/analyze"
              className="byline text-xs hover:text-accent transition-colors"
            >
              Analyze
            </Link>
            <Link
              href="/history"
              className="byline text-xs hover:text-accent transition-colors"
            >
              Archives
            </Link>
            <Link
              href="/team"
              className="byline text-xs hover:text-accent transition-colors"
            >
              Editorial Board
            </Link>
            <Link
              href="/admin"
              className="byline text-xs hover:text-accent transition-colors"
            >
              Dashboard
            </Link>
          </nav>
          
          <div className="flex items-center gap-2">
            <time className="text-xs byline text-muted-foreground hidden sm:block">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          </div>
        </div>
      </div>
      <div className="h-1 bg-gradient-to-r from-[var(--editorial-red)] via-[var(--editorial-blue)] to-[var(--editorial-gold)]" />
    </header>
  );
}

"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Masthead() {
  return (
    <header className="border-b-4 border-accent/30 bg-secondary/30 relative z-20">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <Link href="/">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="headline-lg text-accent neon-text">VERIQUANT</h1>
              <p className="byline text-xs text-muted-foreground mt-1">
                TRUTH THROUGH TECHNOLOGY
              </p>
            </motion.div>
          </Link>
          
          <nav className="flex items-center gap-6">
            <Link href="/analyze">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="editorial-sans text-sm font-semibold text-foreground hover:text-accent transition-colors"
              >
                Analyze
              </motion.span>
            </Link>
            
            <Link href="/history">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="editorial-sans text-sm font-semibold text-foreground hover:text-accent transition-colors"
              >
                History
              </motion.span>
            </Link>
            
            <Link href="/team">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="editorial-sans text-sm font-semibold text-foreground hover:text-accent transition-colors"
              >
                Team
              </motion.span>
            </Link>
            
            <Link href="/ui-kit">
              <motion.span
                whileHover={{ scale: 1.05 }}
                className="editorial-sans text-sm font-semibold text-accent hover:text-accent/80 transition-colors"
              >
                UI Kit
              </motion.span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
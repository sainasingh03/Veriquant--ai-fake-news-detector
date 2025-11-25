"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SAMPLE_HEADLINES = [
  "Breaking: AI detection accuracy reaches 94.7% in latest benchmark tests",
  "Misinformation spreads 6x faster than verified news on social platforms",
  "New study reveals deepfake videos harder to detect in emotional contexts",
  "Global fact-checking coalition announces unified verification standards",
  "Machine learning models now identify propaganda patterns in real-time",
];

export default function HeadlineTicker() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SAMPLE_HEADLINES.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="border-y border-foreground/20 bg-accent/5 overflow-hidden">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center gap-4">
          <div className="byline text-xs font-bold text-accent shrink-0">
            LATEST
          </div>
          <div className="relative flex-1 h-5 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 flex items-center"
              >
                <p className="text-sm editorial-sans font-medium truncate">
                  {SAMPLE_HEADLINES[currentIndex]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

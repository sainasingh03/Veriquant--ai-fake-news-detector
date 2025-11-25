"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Filter, Search } from "lucide-react";
import Link from "next/link";
import Masthead from "@/components/editorial/Masthead";
import PaperCard from "@/components/editorial/PaperCard";
import PaperFiberBackground from "@/components/PaperFiberBackground";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Mock archived analyses
const ARCHIVED_ANALYSES = [
  {
    id: 1,
    title: "COVID-19 Vaccine Microchip Conspiracy",
    verdict: "disputed",
    confidence: 0.92,
    date: "2024-01-15",
    excerpt: "This claim has been thoroughly investigated and debunked by multiple fact-checking organizations...",
  },
  {
    id: 2,
    title: "Climate Change Record Temperatures 2023",
    verdict: "verified",
    confidence: 0.88,
    date: "2024-01-20",
    excerpt: "NASA and NOAA data confirms that 2023 saw record-breaking global temperatures...",
  },
  {
    id: 3,
    title: "Moon Landing Hoax Theory",
    verdict: "disputed",
    confidence: 0.95,
    date: "2024-01-22",
    excerpt: "The Apollo 11 moon landing has been verified through extensive evidence...",
  },
  {
    id: 4,
    title: "New Alzheimer's Drug FDA Approval",
    verdict: "verified",
    confidence: 0.85,
    date: "2024-01-25",
    excerpt: "The FDA has officially approved a new Alzheimer's treatment following successful clinical trials...",
  },
  {
    id: 5,
    title: "5G Towers Cause Health Issues",
    verdict: "disputed",
    confidence: 0.89,
    date: "2024-01-28",
    excerpt: "Extensive research by health organizations worldwide has found no evidence linking 5G technology...",
  },
  {
    id: 6,
    title: "Archaeological Discovery in Egypt",
    verdict: "mixed",
    confidence: 0.65,
    date: "2024-02-01",
    excerpt: "An archaeological team has reported finding new artifacts in Egypt...",
  },
  {
    id: 7,
    title: "Election Fraud Claims 2024",
    verdict: "disputed",
    confidence: 0.91,
    date: "2024-02-05",
    excerpt: "Claims of widespread election fraud have been thoroughly investigated by election officials...",
  },
  {
    id: 8,
    title: "AI Breakthrough in Cancer Detection",
    verdict: "verified",
    confidence: 0.82,
    date: "2024-02-08",
    excerpt: "A new AI system for cancer detection has been published in a peer-reviewed journal...",
  },
];

const VERDICT_COLORS = {
  verified: "text-[var(--editorial-verified)]",
  disputed: "text-[var(--editorial-disputed)]",
  mixed: "text-[var(--editorial-blue)]",
  unverified: "text-[var(--editorial-neutral)]",
};

export default function HistoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterVerdict, setFilterVerdict] = useState("all");

  const filteredAnalyses = ARCHIVED_ANALYSES.filter((analysis) => {
    const matchesSearch = analysis.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterVerdict === "all" || analysis.verdict === filterVerdict;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen">
      <PaperFiberBackground />
      <Masthead />
      
      <main className="relative z-10 container mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="headline-xl mb-4">Archives</h1>
          <p className="text-lg editorial-sans text-muted-foreground max-w-3xl">
            Browse through our comprehensive database of verified analyses and fact-checks
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <PaperCard variant="bordered" className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search analyses..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Verdict Filter */}
              <Select value={filterVerdict} onValueChange={setFilterVerdict}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <Filter className="w-4 h-4 mr-2" />
                  <SelectValue placeholder="Filter by verdict" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Verdicts</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="disputed">Disputed</SelectItem>
                  <SelectItem value="mixed">Mixed Evidence</SelectItem>
                  <SelectItem value="unverified">Unverified</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </PaperCard>
        </motion.div>

        {/* Results */}
        <div className="space-y-4">
          {filteredAnalyses.map((analysis, index) => (
            <motion.div
              key={analysis.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link href={`/result/${analysis.id}`}>
                <PaperCard variant="bordered" className="p-6 hover:border-accent transition-all hover:shadow-lg cursor-pointer">
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    {/* Date Badge */}
                    <div className="shrink-0 border-2 border-foreground p-3 text-center w-20">
                      <Calendar className="w-5 h-5 mx-auto mb-1" />
                      <div className="byline text-[10px]">
                        {new Date(analysis.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="headline-md text-lg">{analysis.title}</h3>
                        <div className="shrink-0">
                          <span
                            className={`byline text-xs font-bold uppercase ${
                              VERDICT_COLORS[analysis.verdict as keyof typeof VERDICT_COLORS]
                            }`}
                          >
                            {analysis.verdict}
                          </span>
                        </div>
                      </div>
                      <p className="editorial-sans text-sm text-muted-foreground mb-2">
                        {analysis.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>Confidence: {Math.round(analysis.confidence * 100)}%</span>
                        <span>•</span>
                        <span>{analysis.date}</span>
                      </div>
                    </div>
                  </div>
                </PaperCard>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* No Results */}
        {filteredAnalyses.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <PaperCard variant="bordered" className="p-12">
              <h3 className="headline-md mb-2">No Results Found</h3>
              <p className="editorial-sans text-muted-foreground">
                Try adjusting your search or filter criteria
              </p>
            </PaperCard>
          </motion.div>
        )}
      </main>
    </div>
  );
}

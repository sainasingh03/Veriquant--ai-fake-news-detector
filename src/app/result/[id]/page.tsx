"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Download, Share2, Flag, FileText } from "lucide-react";
import Link from "next/link";
import Masthead from "@/components/editorial/Masthead";
import PaperCard from "@/components/editorial/PaperCard";
import VerdictBanner from "@/components/editorial/VerdictBanner";
import EvidenceRail from "@/components/editorial/EvidenceRail";
import PaperFiberBackground from "@/components/PaperFiberBackground";
import { Button } from "@/components/ui/button";

// Mock data - in real app this would come from API
const MOCK_ANALYSIS = {
  id: "abc123",
  verdict: "disputed" as const,
  confidence: 0.73,
  title: "Breaking: Scientists Discover New Species of Deep-Sea Creature",
  content: `Marine biologists at the Oceanic Research Institute announced today the discovery of a previously unknown species of bioluminescent jellyfish in the Mariana Trench. The creature, tentatively named Aurelia profundus, exhibits unique characteristics that challenge our understanding of deep-sea adaptation.

The research team, led by Dr. Sarah Martinez, deployed advanced remote-operated vehicles equipped with specialized cameras to depths exceeding 10,000 meters. "This discovery represents a significant milestone in marine biology," stated Dr. Martinez during a press conference. "The jellyfish's ability to produce light at such extreme depths suggests evolutionary adaptations we've never seen before."

Initial analysis indicates the species may have existed in isolation for millions of years. The creature's transparent bell measures approximately 30 centimeters in diameter, with trailing tentacles extending up to two meters. Unique photophores along its body produce a distinctive blue-green luminescence.

However, several aspects of this announcement have raised questions among the scientific community. The research institute has not yet published peer-reviewed findings, and independent verification of the discovery remains pending.`,
  metadata: {
    author: "Science Daily News",
    publishedDate: "2024-01-15",
    source: "https://example.com/science-news",
    claimCount: 8,
    sourcesChecked: 23,
  },
  evidence: [
    {
      id: "1",
      type: "source" as const,
      title: "Oceanic Research Institute - Official Statement",
      description: "Press release confirms expedition but lacks detailed findings",
      url: "https://example.com/ori-statement",
      author: "ORI Communications",
      date: "Jan 15, 2024",
      reliability: 0.85,
    },
    {
      id: "2",
      type: "contradiction" as const,
      title: "Marine Biology Journal - No Peer Review Found",
      description: "No published papers matching this discovery in major journals",
      reliability: 0.92,
    },
    {
      id: "3",
      type: "fact" as const,
      title: "Dr. Sarah Martinez Profile Verified",
      description: "Credentials confirmed, but no recent publications on jellyfish",
      author: "Academic Verification Database",
      reliability: 0.88,
    },
    {
      id: "4",
      type: "claim" as const,
      title: "Similar Claims History",
      description: "Three similar unverified discoveries from same source in past year",
      date: "2023-2024",
      reliability: 0.45,
    },
    {
      id: "5",
      type: "source" as const,
      title: "Deep-Sea Research Community Forum",
      description: "Scientists discuss lack of independent confirmation",
      url: "https://example.com/forum-discussion",
      date: "Jan 16, 2024",
      reliability: 0.78,
    },
  ],
  keyFindings: [
    "Press release exists but lacks peer-reviewed publication",
    "Source has history of premature announcements",
    "Independent scientific verification pending",
    "Some factual elements (depth, location) are plausible",
  ],
  recommendation: "Treat with skepticism until peer-reviewed research is published. The discovery may be legitimate but requires independent verification from the scientific community.",
};

export default function ResultPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <PaperFiberBackground />
        <Masthead />
        <div className="relative z-10 flex items-center justify-center min-h-[60vh]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            {/* Scan Beam Animation */}
            <div className="relative w-64 h-64 mx-auto mb-8">
              <div className="absolute inset-0 border-4 border-foreground"></div>
              <motion.div
                className="absolute inset-x-0 h-1 bg-accent"
                animate={{
                  y: [0, 240, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <FileText className="w-20 h-20 text-muted-foreground" />
              </div>
            </div>
            <h2 className="headline-md mb-2">Analyzing Content</h2>
            <p className="editorial-sans text-muted-foreground">
              Cross-referencing sources and verifying claims...
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <PaperFiberBackground />
      <Masthead />
      
      <main className="relative z-10 container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link href="/analyze">
          <Button variant="outline" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            New Analysis
          </Button>
        </Link>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - Article */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            {/* Verdict Banner */}
            <VerdictBanner
              verdict={MOCK_ANALYSIS.verdict}
              confidence={MOCK_ANALYSIS.confidence}
              className="mb-6"
            />

            {/* Article Card with Fold-Open Animation */}
            <motion.div
              initial={{ scaleY: 0, originY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <PaperCard variant="bordered" className="p-8">
                {/* Article Header */}
                <div className="border-b-2 border-foreground pb-6 mb-6">
                  <h1 className="headline-lg mb-4">{MOCK_ANALYSIS.title}</h1>
                  <div className="flex flex-wrap items-center gap-4 text-sm editorial-sans text-muted-foreground">
                    <span className="byline">{MOCK_ANALYSIS.metadata.author}</span>
                    <span>•</span>
                    <span>{MOCK_ANALYSIS.metadata.publishedDate}</span>
                    <span>•</span>
                    <span>{MOCK_ANALYSIS.metadata.sourcesChecked} sources checked</span>
                  </div>
                </div>

                {/* Article Content */}
                <div className="body-text space-y-4 mb-8">
                  {MOCK_ANALYSIS.content.split('\n\n').map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                {/* Key Findings */}
                <div className="border-t-2 border-foreground pt-6">
                  <h3 className="headline-md text-lg mb-4">Key Findings</h3>
                  <ul className="space-y-2">
                    {MOCK_ANALYSIS.keyFindings.map((finding, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3 editorial-sans"
                      >
                        <span className="text-accent font-bold mt-1">→</span>
                        <span>{finding}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Recommendation */}
                <div className="mt-6 p-4 bg-accent/10 border-l-4 border-accent">
                  <h4 className="byline text-sm mb-2">Editorial Recommendation</h4>
                  <p className="editorial-sans text-sm">{MOCK_ANALYSIS.recommendation}</p>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-border">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export Report
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Analysis
                  </Button>
                  <Button variant="outline" size="sm">
                    <Flag className="w-4 h-4 mr-2" />
                    Report Issue
                  </Button>
                </div>
              </PaperCard>
            </motion.div>
          </motion.div>

          {/* Evidence Rail */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-24">
              <EvidenceRail evidence={MOCK_ANALYSIS.evidence} />
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
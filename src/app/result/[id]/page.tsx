"use client";

import { useEffect, useState, use } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Download, Share2, Flag, FileText, AlertTriangle, Brain, BarChart3, ShieldCheck } from "lucide-react";
import Link from "next/link";
import Masthead from "@/components/editorial/Masthead";
import PaperCard from "@/components/editorial/PaperCard";
import VerdictBanner from "@/components/editorial/VerdictBanner";
import EvidenceRail from "@/components/editorial/EvidenceRail";
import PaperFiberBackground from "@/components/PaperFiberBackground";
import { Button } from "@/components/ui/button";

interface AnalysisData {
  id: number;
  type: string;
  inputContent: string;
  title: string;
  verdict: "verified" | "disputed" | "unverified" | "mixed";
  confidence: number;
  content: string;
  keyFindings: string[];
  recommendation: string;
  metadata: {
    analyzedAt: string;
    method: string;
    contentLength: number;
    linguisticAnalysis?: {
      emotionalTone: string;
      biasLevel: string;
      clickbaitScore: number;
      exaggerationLevel: string;
    };
    sourceCredibility?: {
      score: number;
      factors: string[];
    };
    verdictType?: string;
    verificationSources?: {
      type: 'google' | 'wikipedia' | 'news' | 'government' | 'academic';
      title: string;
      url: string;
      summary: string;
      reliability: number;
      agreesWithClaim: boolean;
    }[];
    detectedIssues?: string[];
  };
  evidence: {
    id: number;
    type: "source" | "claim" | "fact" | "contradiction";
    title: string;
    description: string;
    url?: string;
    author?: string;
    date?: string;
    reliability: number;
  }[];
  createdAt: string;
}

export default function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [isLoading, setIsLoading] = useState(true);
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const response = await fetch(`/api/analysis/${resolvedParams.id}`);
        
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to fetch analysis");
        }
        
        const data = await response.json();
        setAnalysis(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setIsLoading(false);
      }
    };

    fetchAnalysis();
  }, [resolvedParams.id]);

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
            <div className="relative w-64 h-64 mx-auto mb-8">
              <div className="absolute inset-0 border-4 border-foreground"></div>
              <motion.div
                className="absolute inset-x-0 h-1 bg-accent"
                animate={{ y: [0, 240, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <FileText className="w-20 h-20 text-muted-foreground" />
              </div>
            </div>
            <h2 className="headline-md mb-2">Loading Analysis</h2>
            <p className="editorial-sans text-muted-foreground">
              Retrieving verification results...
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="min-h-screen">
        <PaperFiberBackground />
        <Masthead />
        <div className="relative z-10 flex items-center justify-center min-h-[60vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center max-w-md"
          >
            <AlertTriangle className="w-16 h-16 mx-auto mb-4 text-destructive" />
            <h2 className="headline-md mb-2">Analysis Not Found</h2>
            <p className="editorial-sans text-muted-foreground mb-6">
              {error || "The requested analysis could not be found."}
            </p>
            <Link href="/analyze">
              <Button>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Start New Analysis
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  const linguisticAnalysis = analysis.metadata?.linguisticAnalysis;
  const sourceCredibility = analysis.metadata?.sourceCredibility;
  const verdictType = analysis.metadata?.verdictType || analysis.verdict;

  const formattedEvidence = analysis.evidence.map(ev => ({
    ...ev,
    id: String(ev.id),
  }));

  return (
    <div className="min-h-screen">
      <PaperFiberBackground />
      <Masthead />
      
      <main className="relative z-10 container mx-auto px-4 py-8">
        <Link href="/analyze">
          <Button variant="outline" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            New Analysis
          </Button>
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            <VerdictBanner
              verdict={analysis.verdict}
              confidence={analysis.confidence}
              className="mb-6"
            />

            <motion.div
              initial={{ scaleY: 0, originY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <PaperCard variant="bordered" className="p-8">
                <div className="border-b-2 border-foreground pb-6 mb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="byline text-xs px-2 py-1 bg-accent/20 text-accent uppercase">
                      {verdictType}
                    </span>
                    <span className="byline text-xs text-muted-foreground">
                      {Math.round(analysis.confidence * 100)}% confidence
                    </span>
                  </div>
                  <h1 className="headline-lg mb-4">{analysis.title}</h1>
                  <div className="flex flex-wrap items-center gap-4 text-sm editorial-sans text-muted-foreground">
                    <span>Analyzed: {new Date(analysis.createdAt).toLocaleDateString()}</span>
                    <span>•</span>
                    <span>{analysis.content?.length || 0} characters analyzed</span>
                    <span>•</span>
                    <span>{analysis.evidence?.length || 0} evidence points</span>
                  </div>
                </div>

                <div className="body-text space-y-4 mb-8">
                  <h3 className="headline-md text-lg mb-2">Analyzed Content</h3>
                  <div className="p-4 bg-secondary/30 border border-border rounded max-h-[300px] overflow-y-auto">
                    <p className="editorial-serif whitespace-pre-wrap">{analysis.content}</p>
                  </div>
                </div>

                {linguisticAnalysis && (
                  <div className="mb-8 p-6 bg-secondary/20 border border-border rounded">
                    <div className="flex items-center gap-2 mb-4">
                      <Brain className="w-5 h-5 text-accent" />
                      <h3 className="headline-md text-lg">NLP Analysis</h3>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-3 bg-background rounded">
                        <div className="text-2xl font-bold text-accent">{linguisticAnalysis.clickbaitScore}%</div>
                        <div className="text-xs editorial-sans text-muted-foreground">Clickbait Score</div>
                      </div>
                      <div className="text-center p-3 bg-background rounded">
                        <div className="text-lg font-bold">{linguisticAnalysis.emotionalTone}</div>
                        <div className="text-xs editorial-sans text-muted-foreground">Emotional Tone</div>
                      </div>
                      <div className="text-center p-3 bg-background rounded">
                        <div className="text-lg font-bold">{linguisticAnalysis.biasLevel}</div>
                        <div className="text-xs editorial-sans text-muted-foreground">Bias Level</div>
                      </div>
                      <div className="text-center p-3 bg-background rounded">
                        <div className="text-lg font-bold">{linguisticAnalysis.exaggerationLevel}</div>
                        <div className="text-xs editorial-sans text-muted-foreground">Exaggeration</div>
                      </div>
                    </div>
                  </div>
                )}

                {sourceCredibility && (
                  <div className="mb-8 p-6 bg-secondary/20 border border-border rounded">
                    <div className="flex items-center gap-2 mb-4">
                      <ShieldCheck className="w-5 h-5 text-accent" />
                      <h3 className="headline-md text-lg">Source Credibility</h3>
                      <span className="ml-auto text-2xl font-bold text-accent">{sourceCredibility.score}%</span>
                    </div>
                    {sourceCredibility.factors.length > 0 && (
                      <ul className="space-y-2">
                        {sourceCredibility.factors.map((factor, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm editorial-sans">
                            <span className="text-accent mt-1">→</span>
                            <span>{factor}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}

                <div className="border-t-2 border-foreground pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <BarChart3 className="w-5 h-5 text-accent" />
                    <h3 className="headline-md text-lg">Key Findings</h3>
                  </div>
                  <ul className="space-y-2">
                    {analysis.keyFindings?.map((finding, i) => (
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

                {analysis.metadata.verificationSources && analysis.metadata.verificationSources.length > 0 && (
                  <div className="mt-8 p-6 bg-secondary/20 border border-border rounded">
                    <div className="flex items-center gap-2 mb-4">
                      <ShieldCheck className="w-5 h-5 text-accent" />
                      <h3 className="headline-md text-lg">Verified Sources</h3>
                      <span className="ml-auto text-sm text-muted-foreground">
                        {analysis.metadata.verificationSources.length} sources checked
                      </span>
                    </div>
                    <div className="space-y-4">
                      {analysis.metadata.verificationSources.map((source, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                          className="p-4 bg-background rounded border border-border hover:border-accent transition-colors"
                        >
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="byline text-xs px-2 py-0.5 bg-accent/20 text-accent uppercase">
                                  {source.type}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {Math.round(source.reliability * 100)}% reliable
                                </span>
                                {source.agreesWithClaim ? (
                                  <span className="text-xs px-2 py-0.5 bg-green-500/20 text-green-600 rounded">
                                    Supports Claim
                                  </span>
                                ) : (
                                  <span className="text-xs px-2 py-0.5 bg-red-500/20 text-red-600 rounded">
                                    Contradicts
                                  </span>
                                )}
                              </div>
                              <h4 className="font-bold text-sm mb-1">{source.title}</h4>
                              <p className="text-sm text-muted-foreground editorial-sans">{source.summary}</p>
                            </div>
                          </div>
                          {source.url && (
                            <a
                              href={source.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-accent hover:underline break-all"
                            >
                              {source.url}
                            </a>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {analysis.metadata.detectedIssues && analysis.metadata.detectedIssues.length > 0 && (
                  <div className="mt-6 p-6 bg-yellow-500/10 border-l-4 border-yellow-500 rounded">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle className="w-5 h-5 text-yellow-600" />
                      <h4 className="headline-md text-base">Detected Issues</h4>
                    </div>
                    <ul className="space-y-2">
                      {analysis.metadata.detectedIssues.map((issue, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm editorial-sans">
                          <span className="text-yellow-600 mt-1">⚠</span>
                          <span>{issue}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-6 p-4 bg-accent/10 border-l-4 border-accent">
                  <h4 className="byline text-sm mb-2">Editorial Recommendation</h4>
                  <p className="editorial-sans text-sm">{analysis.recommendation}</p>
                </div>

                <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-border">
                  <Button variant="outline" size="sm" onClick={() => {
                    const report = `VERIQUANT Analysis Report\n\nTitle: ${analysis.title}\nVerdict: ${analysis.verdict.toUpperCase()}\nConfidence: ${Math.round(analysis.confidence * 100)}%\n\nKey Findings:\n${analysis.keyFindings?.map(f => `- ${f}`).join('\n')}\n\nRecommendation:\n${analysis.recommendation}`;
                    const blob = new Blob([report], { type: 'text/plain' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `veriquant-report-${analysis.id}.txt`;
                    a.click();
                  }}>
                    <Download className="w-4 h-4 mr-2" />
                    Export Report
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: `VERIQUANT: ${analysis.title}`,
                        text: `Verdict: ${analysis.verdict.toUpperCase()} (${Math.round(analysis.confidence * 100)}% confidence)`,
                        url: window.location.href,
                      });
                    } else {
                      navigator.clipboard.writeText(window.location.href);
                    }
                  }}>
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

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-24">
              {formattedEvidence.length > 0 ? (
                <EvidenceRail evidence={formattedEvidence} />
              ) : (
                <PaperCard variant="bordered" className="p-6">
                  <h3 className="byline text-sm font-bold mb-2">EVIDENCE TRAIL</h3>
                  <p className="text-sm editorial-sans text-muted-foreground">
                    No specific evidence items were generated for this analysis.
                  </p>
                </PaperCard>
              )}
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Clock, Eye } from "lucide-react";
import Masthead from "@/components/editorial/Masthead";
import PaperCard from "@/components/editorial/PaperCard";
import PaperFiberBackground from "@/components/PaperFiberBackground";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

// Mock pending analyses for review
const PENDING_ANALYSES = [
  {
    id: 5,
    title: "5G Towers Cause Health Issues",
    verdict: "disputed",
    confidence: 0.89,
    submittedBy: "Anonymous",
    submittedDate: "2024-01-28",
    status: "pending",
  },
  {
    id: 6,
    title: "Archaeological Discovery in Egypt",
    verdict: "mixed",
    confidence: 0.65,
    submittedBy: "user@example.com",
    submittedDate: "2024-02-01",
    status: "pending",
  },
  {
    id: 10,
    title: "Deep Sea Species Discovery",
    verdict: "unverified",
    confidence: 0.58,
    submittedBy: "john.doe@example.com",
    submittedDate: "2024-02-12",
    status: "pending",
  },
];

const APPROVED_ANALYSES = [
  {
    id: 1,
    title: "COVID-19 Vaccine Microchip Conspiracy",
    verdict: "disputed",
    confidence: 0.92,
    reviewedBy: "admin@veriquant.ai",
    reviewedDate: "2024-01-16",
    status: "approved",
  },
  {
    id: 2,
    title: "Climate Change Record Temperatures 2023",
    verdict: "verified",
    confidence: 0.88,
    reviewedBy: "admin@veriquant.ai",
    reviewedDate: "2024-01-21",
    status: "approved",
  },
];

const REJECTED_ANALYSES = [
  {
    id: 9,
    title: "Flat Earth Evidence Compilation",
    verdict: "disputed",
    confidence: 0.97,
    reviewedBy: "admin@veriquant.ai",
    reviewedDate: "2024-02-11",
    status: "rejected",
    reason: "Clearly disproven conspiracy theory",
  },
];

export default function AdminPage() {
  const [selectedAnalysis, setSelectedAnalysis] = useState<number | null>(null);
  const [adminNotes, setAdminNotes] = useState("");

  const handleApprove = (id: number) => {
    console.log(`Approving analysis ${id} with notes:`, adminNotes);
    // In real app, call API endpoint
    setAdminNotes("");
    setSelectedAnalysis(null);
  };

  const handleReject = (id: number) => {
    console.log(`Rejecting analysis ${id} with notes:`, adminNotes);
    // In real app, call API endpoint
    setAdminNotes("");
    setSelectedAnalysis(null);
  };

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
          <h1 className="headline-xl mb-4">Admin Dashboard</h1>
          <p className="text-lg editorial-sans text-muted-foreground">
            Review and manage analysis submissions
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: "Pending Review", value: PENDING_ANALYSES.length, icon: Clock, color: "text-[var(--editorial-blue)]" },
            { label: "Approved", value: APPROVED_ANALYSES.length, icon: CheckCircle, color: "text-[var(--editorial-verified)]" },
            { label: "Rejected", value: REJECTED_ANALYSES.length, icon: XCircle, color: "text-[var(--editorial-disputed)]" },
            { label: "Total Processed", value: APPROVED_ANALYSES.length + REJECTED_ANALYSES.length, icon: Eye, color: "text-accent" },
          ].map((stat, index) => (
            <PaperCard key={stat.label} variant="bordered" className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="byline text-xs text-muted-foreground mb-1">{stat.label}</div>
                  <div className="headline-lg text-2xl">{stat.value}</div>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </PaperCard>
          ))}
        </motion.div>

        {/* Review Queue */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs defaultValue="pending" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-3 mb-6">
              <TabsTrigger value="pending">Pending ({PENDING_ANALYSES.length})</TabsTrigger>
              <TabsTrigger value="approved">Approved</TabsTrigger>
              <TabsTrigger value="rejected">Rejected</TabsTrigger>
            </TabsList>

            {/* Pending Tab */}
            <TabsContent value="pending" className="space-y-4">
              {PENDING_ANALYSES.map((analysis) => (
                <PaperCard key={analysis.id} variant="elevated" className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="headline-md text-lg mb-2">{analysis.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm editorial-sans text-muted-foreground">
                        <span>Verdict: <span className="font-semibold text-accent uppercase">{analysis.verdict}</span></span>
                        <span>Confidence: {Math.round(analysis.confidence * 100)}%</span>
                        <span>Submitted: {analysis.submittedDate}</span>
                        <span>By: {analysis.submittedBy}</span>
                      </div>
                    </div>
                  </div>

                  {selectedAnalysis === analysis.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="border-t-2 border-foreground pt-4 mt-4"
                    >
                      <label className="block byline text-xs mb-2">ADMIN NOTES</label>
                      <Textarea
                        placeholder="Add notes about this review..."
                        value={adminNotes}
                        onChange={(e) => setAdminNotes(e.target.value)}
                        className="mb-4"
                        rows={3}
                      />
                      <div className="flex gap-3">
                        <Button
                          onClick={() => handleApprove(analysis.id)}
                          className="flex-1 bg-[var(--editorial-verified)] hover:bg-[var(--editorial-verified)]/80"
                        >
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Approve
                        </Button>
                        <Button
                          onClick={() => handleReject(analysis.id)}
                          variant="outline"
                          className="flex-1 border-[var(--editorial-disputed)] text-[var(--editorial-disputed)] hover:bg-[var(--editorial-disputed)]/10"
                        >
                          <XCircle className="w-4 h-4 mr-2" />
                          Reject
                        </Button>
                        <Button
                          onClick={() => {
                            setSelectedAnalysis(null);
                            setAdminNotes("");
                          }}
                          variant="ghost"
                        >
                          Cancel
                        </Button>
                      </div>
                    </motion.div>
                  )}

                  {selectedAnalysis !== analysis.id && (
                    <div className="flex gap-3 mt-4">
                      <Button
                        onClick={() => setSelectedAnalysis(analysis.id)}
                        variant="outline"
                        className="flex-1"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Review
                      </Button>
                    </div>
                  )}
                </PaperCard>
              ))}

              {PENDING_ANALYSES.length === 0 && (
                <PaperCard variant="bordered" className="p-12 text-center">
                  <Clock className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="headline-md mb-2">No Pending Reviews</h3>
                  <p className="editorial-sans text-muted-foreground">
                    All analyses have been reviewed
                  </p>
                </PaperCard>
              )}
            </TabsContent>

            {/* Approved Tab */}
            <TabsContent value="approved" className="space-y-4">
              {APPROVED_ANALYSES.map((analysis) => (
                <PaperCard key={analysis.id} variant="bordered" className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="headline-md text-lg mb-2">{analysis.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm editorial-sans text-muted-foreground">
                        <span className="text-[var(--editorial-verified)] font-semibold">✓ APPROVED</span>
                        <span>Reviewed: {analysis.reviewedDate}</span>
                        <span>By: {analysis.reviewedBy}</span>
                      </div>
                    </div>
                    <CheckCircle className="w-6 h-6 text-[var(--editorial-verified)]" />
                  </div>
                </PaperCard>
              ))}
            </TabsContent>

            {/* Rejected Tab */}
            <TabsContent value="rejected" className="space-y-4">
              {REJECTED_ANALYSES.map((analysis) => (
                <PaperCard key={analysis.id} variant="bordered" className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="headline-md text-lg mb-2">{analysis.title}</h3>
                      <div className="flex flex-wrap gap-4 text-sm editorial-sans text-muted-foreground mb-3">
                        <span className="text-[var(--editorial-disputed)] font-semibold">✗ REJECTED</span>
                        <span>Reviewed: {analysis.reviewedDate}</span>
                        <span>By: {analysis.reviewedBy}</span>
                      </div>
                      {analysis.reason && (
                        <div className="bg-accent/10 border-l-4 border-accent p-3">
                          <p className="text-sm editorial-sans">
                            <span className="font-semibold">Reason:</span> {analysis.reason}
                          </p>
                        </div>
                      )}
                    </div>
                    <XCircle className="w-6 h-6 text-[var(--editorial-disputed)]" />
                  </div>
                </PaperCard>
              ))}
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  );
}

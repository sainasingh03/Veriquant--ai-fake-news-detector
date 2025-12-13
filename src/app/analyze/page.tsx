"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Link as LinkIcon, Image as ImageIcon, Loader2, Sparkles, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import Masthead from "@/components/editorial/Masthead";
import PaperCard from "@/components/editorial/PaperCard";
import PaperFiberBackground from "@/components/PaperFiberBackground";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type InputMode = "text" | "url" | "image";

export default function AnalyzePage() {
  const router = useRouter();
  const [mode, setMode] = useState<InputMode>("text");
  const [textInput, setTextInput] = useState("");
  const [urlInput, setUrlInput] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setError(null);
    
    try {
      let response;
      
      if (mode === "text") {
        response = await fetch("/api/analyze/text", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: textInput }),
        });
      } else if (mode === "url") {
        response = await fetch("/api/analyze/url", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ url: urlInput }),
        });
      } else if (mode === "image" && imageFile) {
        const formData = new FormData();
        formData.append("image", imageFile);
        response = await fetch("/api/analyze/image", {
          method: "POST",
          body: formData,
        });
      }

      if (!response) {
        throw new Error("No input provided");
      }

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Analysis failed");
      }

      const result = await response.json();
      router.push(`/result/${result.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred during analysis");
      setIsAnalyzing(false);
    }
  };

  const canAnalyze = () => {
    if (mode === "text" && textInput.trim().length > 10) return true;
    if (mode === "url" && urlInput.trim().length > 0) return true;
    if (mode === "image" && imageFile) return true;
    return false;
  };

  return (
    <div className="min-h-screen">
      <PaperFiberBackground />
      <Masthead />
      
      <main className="relative z-10 container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="headline-lg mb-4">Verify Your Source</h1>
            <p className="text-lg editorial-sans text-muted-foreground">
              Submit text, URLs, or images for comprehensive fact-checking analysis
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-destructive/10 border border-destructive/50 rounded flex items-center gap-3"
            >
              <AlertCircle className="w-5 h-5 text-destructive" />
              <p className="text-sm editorial-sans text-destructive">{error}</p>
            </motion.div>
          )}

          {/* Analysis Card */}
          <PaperCard variant="elevated" className="p-8">
            <Tabs value={mode} onValueChange={(v) => setMode(v as InputMode)}>
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="text" className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  <span className="hidden sm:inline">Text</span>
                </TabsTrigger>
                <TabsTrigger value="url" className="flex items-center gap-2">
                  <LinkIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">URL</span>
                </TabsTrigger>
                <TabsTrigger value="image" className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">Image</span>
                </TabsTrigger>
              </TabsList>

              <AnimatePresence mode="wait">
                <TabsContent value="text" className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <label className="block byline text-xs mb-2">
                      ARTICLE TEXT OR CLAIM
                    </label>
                    <Textarea
                      placeholder="Paste the article text, news claim, or statement you want to verify..."
                      className="min-h-[300px] editorial-serif text-base resize-none"
                      value={textInput}
                      onChange={(e) => setTextInput(e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      {textInput.length} characters • Minimum 10 characters required
                    </p>
                  </motion.div>
                </TabsContent>

                <TabsContent value="url" className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <label className="block byline text-xs mb-2">
                      ARTICLE URL
                    </label>
                    <Input
                      type="url"
                      placeholder="https://example.com/article"
                      className="editorial-sans"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground mt-2">
                      We'll fetch and analyze the article content automatically
                    </p>
                  </motion.div>
                </TabsContent>

                <TabsContent value="image" className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <label className="block byline text-xs mb-2">
                      UPLOAD IMAGE
                    </label>
                    <div className="border-2 border-dashed border-border rounded p-8 text-center">
                      <ImageIcon className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="editorial-sans text-sm text-muted-foreground mb-4">
                        Upload a screenshot or image containing text/claims to verify
                      </p>
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                        className="max-w-xs mx-auto"
                      />
                      {imageFile && (
                        <p className="text-xs text-accent mt-4 font-semibold">
                          ✓ {imageFile.name} selected
                        </p>
                      )}
                    </div>
                  </motion.div>
                </TabsContent>
              </AnimatePresence>
            </Tabs>

            {/* Analyze Button */}
            <div className="mt-8 pt-8 border-t border-border">
              <Button
                onClick={handleAnalyze}
                disabled={!canAnalyze() || isAnalyzing}
                className="w-full py-6 text-lg editorial-sans font-bold"
                size="lg"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Analyze Content
                  </>
                )}
              </Button>
            </div>
          </PaperCard>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 grid md:grid-cols-3 gap-4"
          >
            {[
              { label: "Multi-Source", value: "Verification" },
              { label: "AI-Powered", value: "Analysis" },
              { label: "10 Second", value: "Results" },
            ].map((item) => (
              <div key={item.label} className="text-center p-4 bg-secondary/20 border border-border">
                <div className="byline text-xs text-muted-foreground">{item.label}</div>
                <div className="editorial-serif font-bold mt-1">{item.value}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
"use client";

import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Search } from "lucide-react";
import Link from "next/link";
import Masthead from "@/components/editorial/Masthead";
import HeadlineTicker from "@/components/editorial/HeadlineTicker";
import PaperCard from "@/components/editorial/PaperCard";
import NeoBackground from "@/components/NeoBackground";

export default function Home() {
  return (
    <div className="min-h-screen">
      <NeoBackground />
      <Masthead />
      <HeadlineTicker />
      
      <main className="relative z-10">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block mb-6">
                <span className="byline text-sm neon-text">
                  AI-Powered Fact Verification
                </span>
              </div>
              
              <h1 className="headline-xl mb-6 neon-text">
                Separate Fact from Fiction
              </h1>
              
              <p className="text-xl editorial-sans text-muted-foreground mb-8 max-w-2xl mx-auto">
                Advanced machine learning algorithms analyze news articles, claims, and media 
                to deliver accurate verification verdicts in seconds.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/analyze">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-accent text-accent-foreground editorial-sans font-semibold flex items-center gap-2 justify-center hover:bg-accent/90 transition-colors neon-glow"
                  >
                    Start Analysis
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
                
                <Link href="/history">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 border-2 border-accent editorial-sans font-semibold hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    View Archives
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container mx-auto px-4 py-20 border-t-2 border-accent/30">
          <div className="text-center mb-16">
            <h2 className="headline-lg mb-4">How It Works</h2>
            <p className="text-lg editorial-sans text-muted-foreground max-w-2xl mx-auto">
              Our editorial verification system combines journalistic rigor with cutting-edge AI
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Search,
                title: "Deep Analysis",
                description: "Multi-source verification cross-references claims against trusted databases and fact-checking organizations.",
              },
              {
                icon: Shield,
                title: "Credibility Scoring",
                description: "Advanced algorithms assess source reliability, bias indicators, and historical accuracy patterns.",
              },
              {
                icon: Zap,
                title: "Instant Verdicts",
                description: "Real-time processing delivers comprehensive verification reports in under 10 seconds.",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
              >
                <PaperCard variant="elevated" className="p-8 h-full hologram">
                  <feature.icon className="w-12 h-12 mb-6 text-accent" />
                  <h3 className="headline-md text-xl mb-3">{feature.title}</h3>
                  <p className="editorial-sans text-muted-foreground">
                    {feature.description}
                  </p>
                </PaperCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="container mx-auto px-4 py-20 border-t-2 border-accent/30">
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { value: "94.7%", label: "Accuracy Rate" },
              { value: "1.2M+", label: "Articles Verified" },
              { value: "10sec", label: "Avg. Analysis Time" },
              { value: "24/7", label: "Monitoring" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="headline-lg text-accent mb-2 neon-text">{stat.value}</div>
                <div className="byline text-xs text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-20 border-t-2 border-accent/30">
          <PaperCard variant="bordered" className="p-12 max-w-3xl mx-auto text-center hologram">
            <h2 className="headline-lg mb-4">Join the Fight Against Misinformation</h2>
            <p className="text-lg editorial-sans text-muted-foreground mb-8">
              Every verification matters. Help us build a more informed digital society.
            </p>
            <Link href="/analyze">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-accent text-accent-foreground editorial-sans font-bold text-lg neon-glow"
              >
                Verify Your First Claim
              </motion.button>
            </Link>
          </PaperCard>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-4 border-accent/30 bg-secondary/30 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm editorial-sans text-muted-foreground">
            <p>&copy; 2024 VERIQUANT. All rights reserved.</p>
            <p className="mt-2">Truth through Technology</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
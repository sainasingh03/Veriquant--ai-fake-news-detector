"use client";

import { motion } from "framer-motion";
import { ArrowRight, Shield, Zap, Search, Sparkles, Database, Globe } from "lucide-react";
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
        {/* Breaking News Hero */}
        <section className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="inline-block px-4 py-2 bg-accent/20 border-2 border-accent mb-6 neon-glow">
                <span className="byline text-xs neon-text tracking-wider">
                  ⚡ BREAKING TECHNOLOGY
                </span>
              </div>
              
              <h1 className="headline-xl mb-6 neon-text max-w-4xl">
                The Future of Truth Verification Has Arrived
              </h1>
              
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div>
                  <p className="text-lg editorial-serif text-muted-foreground mb-6 leading-relaxed">
                    VERIQUANT deploys military-grade artificial intelligence to combat the global misinformation crisis. 
                    Our quantum-enhanced verification engine processes millions of data points in milliseconds, 
                    delivering verdicts with unprecedented accuracy.
                  </p>
                  
                  <div className="flex flex-wrap gap-4 mb-8">
                    <div className="flex items-center gap-2 text-sm editorial-sans">
                      <Sparkles className="w-4 h-4 text-accent" />
                      <span className="text-muted-foreground">AI-Powered Analysis</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm editorial-sans">
                      <Database className="w-4 h-4 text-accent" />
                      <span className="text-muted-foreground">1.2M+ Database</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm editorial-sans">
                      <Globe className="w-4 h-4 text-accent" />
                      <span className="text-muted-foreground">Global Coverage</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/analyze" className="flex-1 sm:flex-none">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full px-8 py-4 bg-accent text-accent-foreground editorial-sans font-bold flex items-center gap-3 justify-center hover:bg-accent/90 transition-all neon-glow"
                      >
                        <Search className="w-5 h-5" />
                        Analyze Content Now
                        <ArrowRight className="w-5 h-5" />
                      </motion.button>
                    </Link>
                    
                    <Link href="/history" className="flex-1 sm:flex-none">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full px-8 py-4 border-2 border-accent text-accent editorial-sans font-bold hover:bg-accent/10 transition-all"
                      >
                        View Archives
                      </motion.button>
                    </Link>
                  </div>
                </div>
                
                <PaperCard variant="elevated" className="p-8 hologram">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-4 border-b border-accent/30">
                      <span className="byline text-xs neon-text">LIVE METRICS</span>
                      <div className="w-2 h-2 bg-accent rounded-full animate-pulse neon-glow"></div>
                    </div>
                    
                    {[
                      { label: "Accuracy Rate", value: "94.7%", trend: "+2.3%" },
                      { label: "Response Time", value: "8.2sec", trend: "-1.5sec" },
                      { label: "Active Users", value: "12.4K", trend: "+890" },
                      { label: "Verified Today", value: "3,247", trend: "+412" }
                    ].map((metric, i) => (
                      <motion.div
                        key={metric.label}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 + 0.3 }}
                        className="flex items-center justify-between py-3"
                      >
                        <span className="text-sm editorial-sans text-muted-foreground">{metric.label}</span>
                        <div className="text-right">
                          <div className="text-xl font-bold neon-text">{metric.value}</div>
                          <div className="text-xs text-accent">{metric.trend}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </PaperCard>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Technical Features Grid */}
        <section className="border-t-4 border-accent/30 bg-secondary/20">
          <div className="container mx-auto px-4 py-20">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <span className="byline text-xs text-accent mb-4 block">TECHNOLOGICAL SUPERIORITY</span>
                <h2 className="headline-lg mb-4">Next-Generation Verification Engine</h2>
                <p className="text-lg editorial-sans text-muted-foreground max-w-2xl mx-auto">
                  Powered by advanced neural networks and real-time data aggregation
                </p>
              </motion.div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[
                {
                  icon: Search,
                  title: "Multi-Vector Analysis",
                  description: "Cross-references 47+ trusted databases including Reuters, AP, and academic journals. Linguistic pattern recognition identifies manipulation techniques.",
                  stats: "47+ Sources",
                },
                {
                  icon: Shield,
                  title: "Bias Detection Matrix",
                  description: "Proprietary algorithms score source credibility, political lean, and historical accuracy. Real-time tracking of editorial patterns and ownership changes.",
                  stats: "99.2% Detection",
                },
                {
                  icon: Zap,
                  title: "Quantum Processing",
                  description: "Parallel processing architecture analyzes thousands of data points simultaneously. Sub-10-second verdict generation with comprehensive evidence trails.",
                  stats: "8.2sec Avg",
                },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                >
                  <PaperCard variant="bordered" className="p-8 h-full hover:border-accent transition-all duration-300 group">
                    <div className="mb-6 relative">
                      <feature.icon className="w-14 h-14 text-accent group-hover:scale-110 transition-transform duration-300" />
                      <div className="absolute -top-2 -right-2 px-3 py-1 bg-accent/20 border border-accent text-xs editorial-mono neon-glow">
                        {feature.stats}
                      </div>
                    </div>
                    <h3 className="headline-md text-2xl mb-4">{feature.title}</h3>
                    <p className="editorial-sans text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </PaperCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Verification Process Timeline */}
        <section className="container mx-auto px-4 py-20 border-t-4 border-accent/30">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
              >
                <span className="byline text-xs text-accent mb-4 block">VERIFICATION PROTOCOL</span>
                <h2 className="headline-lg mb-4">How VERIQUANT Delivers Truth</h2>
              </motion.div>
            </div>
            
            <div className="space-y-8">
              {[
                {
                  step: "01",
                  title: "Content Ingestion",
                  description: "Submit text, URL, or image. Our parsers extract claims and context.",
                  time: "~2 seconds"
                },
                {
                  step: "02",
                  title: "AI Processing",
                  description: "Neural networks analyze sentiment, bias, and linguistic patterns.",
                  time: "~3 seconds"
                },
                {
                  step: "03",
                  title: "Cross-Verification",
                  description: "Compare against trusted databases and fact-checking organizations.",
                  time: "~2 seconds"
                },
                {
                  step: "04",
                  title: "Verdict Generation",
                  description: "Compile evidence, assign confidence score, deliver comprehensive report.",
                  time: "~1 second"
                }
              ].map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex gap-6 items-start group">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 border-2 border-accent bg-accent/10 flex items-center justify-center headline-md neon-text group-hover:neon-glow transition-all">
                        {step.step}
                      </div>
                    </div>
                    <div className="flex-1 pt-2">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="headline-md text-xl">{step.title}</h3>
                        <span className="text-xs editorial-mono text-accent">{step.time}</span>
                      </div>
                      <p className="editorial-sans text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                  {index < 3 && (
                    <div className="ml-8 my-4 w-0.5 h-8 bg-accent/30"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="border-t-4 border-accent/30 bg-secondary/20">
          <div className="container mx-auto px-4 py-20">
            <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {[
                { value: "94.7%", label: "Accuracy Rate", sublabel: "Verified by independent audits" },
                { value: "1.2M+", label: "Articles Analyzed", sublabel: "Growing database" },
                { value: "8.2sec", label: "Average Analysis", sublabel: "Real-time processing" },
                { value: "24/7", label: "System Uptime", sublabel: "Always monitoring" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center group"
                >
                  <PaperCard variant="elevated" className="p-6 hologram group-hover:neon-glow transition-all">
                    <div className="headline-lg text-5xl text-accent mb-2 neon-text">{stat.value}</div>
                    <div className="headline-md text-base mb-2">{stat.label}</div>
                    <div className="text-xs editorial-sans text-muted-foreground">{stat.sublabel}</div>
                  </PaperCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="container mx-auto px-4 py-20 border-t-4 border-accent/30">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <PaperCard variant="bordered" className="p-12 md:p-16 max-w-4xl mx-auto text-center border-2 border-accent hologram">
              <div className="inline-block px-4 py-2 bg-accent/20 border border-accent mb-6">
                <span className="byline text-xs neon-text">JOIN THE MOVEMENT</span>
              </div>
              
              <h2 className="headline-lg mb-6">Combat Misinformation.<br />Restore Truth.</h2>
              
              <p className="text-lg editorial-serif text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Every verification strengthens our collective defense against digital deception. 
                Be part of the solution. Start analyzing content today.
              </p>
              
              <Link href="/analyze">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-5 bg-accent text-accent-foreground editorial-sans font-bold text-lg flex items-center gap-3 mx-auto neon-glow hover:bg-accent/90 transition-all"
                >
                  <Shield className="w-6 h-6" />
                  Verify Your First Claim
                  <ArrowRight className="w-6 h-6" />
                </motion.button>
              </Link>
              
              <p className="text-sm editorial-sans text-muted-foreground mt-6">
                No credit card required • Instant results • Free tier available
              </p>
            </PaperCard>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-4 border-accent/30 bg-secondary/50 mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="headline-md text-lg mb-4 text-accent">VERIQUANT</h3>
                <p className="text-sm editorial-sans text-muted-foreground mb-4">
                  Advanced AI-powered fact verification platform. Separating truth from fiction since 2024.
                </p>
                <div className="byline text-xs text-accent">TRUTH THROUGH TECHNOLOGY</div>
              </div>
              
              <div>
                <h4 className="headline-md text-base mb-4">Quick Links</h4>
                <ul className="space-y-2 text-sm editorial-sans">
                  <li><Link href="/analyze" className="text-muted-foreground hover:text-accent transition-colors">Analyze Content</Link></li>
                  <li><Link href="/history" className="text-muted-foreground hover:text-accent transition-colors">Analysis History</Link></li>
                  <li><Link href="/team" className="text-muted-foreground hover:text-accent transition-colors">Our Team</Link></li>
                </ul>
              </div>
              
              <div>
                <h4 className="headline-md text-base mb-4">System Status</h4>
                <div className="space-y-3 text-sm editorial-sans">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-accent rounded-full animate-pulse neon-glow"></div>
                    <span className="text-muted-foreground">All systems operational</span>
                  </div>
                  <div className="text-muted-foreground">Last updated: {new Date().toLocaleString()}</div>
                </div>
              </div>
            </div>
            
            <div className="pt-8 border-t border-accent/30 text-center">
              <p className="text-sm editorial-sans text-muted-foreground">
                &copy; {new Date().getFullYear()} VERIQUANT. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Palette, Type, Box, Sparkles, Grid3x3, Layers, 
  Code, ArrowRight, Shield, Zap, Search, AlertCircle,
  CheckCircle, XCircle, Info, ChevronRight
} from "lucide-react";
import Link from "next/link";

export default function UIKitPage() {
  const [activeSection, setActiveSection] = useState("colors");

  const sections = [
    { id: "colors", label: "Color Tokens", icon: Palette },
    { id: "typography", label: "Typography", icon: Type },
    { id: "components", label: "Components", icon: Box },
    { id: "animations", label: "Animations", icon: Sparkles },
    { id: "grid", label: "Grid System", icon: Grid3x3 },
    { id: "effects", label: "Effects & Overlays", icon: Layers },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b-4 border-accent/30 bg-secondary/30">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="headline-lg text-accent mb-2">VERIQUANT UI Kit</h1>
              <p className="editorial-sans text-muted-foreground">
                Futuristic Editorial × Newspaper Hybrid Design System
              </p>
            </div>
            <Link href="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 border-2 border-accent editorial-sans font-semibold hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                Back to Home
              </motion.button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-1">
            <nav className="sticky top-6 space-y-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left editorial-sans font-medium transition-all ${
                    activeSection === section.id
                      ? "bg-accent text-accent-foreground neon-glow"
                      : "hover:bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <section.icon className="w-5 h-5" />
                  {section.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3 space-y-12">
            {activeSection === "colors" && <ColorTokensSection />}
            {activeSection === "typography" && <TypographySection />}
            {activeSection === "components" && <ComponentsSection />}
            {activeSection === "animations" && <AnimationsSection />}
            {activeSection === "grid" && <GridSystemSection />}
            {activeSection === "effects" && <EffectsSection />}
          </main>
        </div>
      </div>
    </div>
  );
}

// Color Tokens Section
function ColorTokensSection() {
  const colors = [
    {
      category: "Editorial Palette",
      tokens: [
        { name: "--editorial-ink", value: "oklch(0.15 0 0)", hex: "#080E15", usage: "Headlines, primary text" },
        { name: "--editorial-paper", value: "oklch(0.06 0.01 240)", hex: "#0B1220", usage: "Background base" },
        { name: "--editorial-red", value: "oklch(0.55 0.22 25)", hex: "#D9534F", usage: "False verdicts, alerts" },
        { name: "--editorial-blue", value: "oklch(0.60 0.18 250)", hex: "#5B8FC7", usage: "Links, info states" },
        { name: "--editorial-gold", value: "oklch(0.65 0.15 75)", hex: "#FFDCA6", usage: "Highlights, accents" },
      ]
    },
    {
      category: "Neon Accents",
      tokens: [
        { name: "--accent", value: "oklch(0.75 0.18 190)", hex: "#63E8FF", usage: "Primary CTA, neon glow" },
        { name: "--accent-foreground", value: "var(--editorial-paper)", hex: "#0B1220", usage: "Text on accent" },
        { name: "--ring", value: "oklch(0.75 0.18 190)", hex: "#63E8FF", usage: "Focus rings" },
      ]
    },
    {
      category: "Semantic Colors",
      tokens: [
        { name: "--editorial-verified", value: "oklch(0.55 0.18 155)", hex: "#4CAF50", usage: "True verdicts" },
        { name: "--editorial-disputed", value: "oklch(0.55 0.22 25)", hex: "#D9534F", usage: "False verdicts" },
        { name: "--editorial-neutral", value: "oklch(0.50 0.05 85)", hex: "#8A9AAE", usage: "Mixed/uncertain" },
      ]
    },
    {
      category: "UI Foundation",
      tokens: [
        { name: "--background", value: "var(--editorial-paper)", hex: "#0B1220", usage: "Page background" },
        { name: "--foreground", value: "oklch(0.96 0.005 85)", hex: "#F5F3EE", usage: "Body text" },
        { name: "--muted", value: "oklch(0.12 0.01 240)", hex: "#1A2332", usage: "Muted backgrounds" },
        { name: "--muted-foreground", value: "oklch(0.65 0.01 85)", hex: "#8A9AAE", usage: "Secondary text" },
        { name: "--border", value: "oklch(0.25 0.01 240)", hex: "#2D3748", usage: "Dividers, borders" },
      ]
    }
  ];

  return (
    <section>
      <h2 className="headline-lg mb-8 neon-text">Color Tokens</h2>
      
      {colors.map((group) => (
        <div key={group.category} className="mb-12">
          <h3 className="headline-md text-xl mb-6 text-accent">{group.category}</h3>
          <div className="grid gap-4">
            {group.tokens.map((token) => (
              <motion.div
                key={token.name}
                whileHover={{ scale: 1.02 }}
                className="border border-border bg-card p-6 hologram"
              >
                <div className="flex items-center gap-6">
                  <div
                    className="w-20 h-20 rounded-lg border-2 border-accent neon-glow"
                    style={{ backgroundColor: token.hex }}
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <code className="editorial-mono text-sm font-semibold text-accent">
                        {token.name}
                      </code>
                      <span className="editorial-mono text-xs text-muted-foreground">
                        {token.hex}
                      </span>
                    </div>
                    <p className="editorial-sans text-sm text-muted-foreground mb-2">
                      {token.usage}
                    </p>
                    <code className="editorial-mono text-xs bg-muted px-3 py-1 rounded">
                      {token.value}
                    </code>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ))}

      <div className="bg-muted/30 border-2 border-accent/30 p-8 mt-8">
        <h4 className="headline-md text-lg mb-4 flex items-center gap-2">
          <Code className="w-5 h-5 text-accent" />
          Usage in Code
        </h4>
        <pre className="editorial-mono text-sm bg-background p-4 rounded overflow-x-auto">
{`/* Tailwind Classes */
<div className="bg-accent text-accent-foreground">...</div>
<div className="text-editorial-verified">...</div>

/* CSS Variables */
.custom-element {
  background: var(--color-accent);
  border-color: var(--color-editorial-gold);
}`}
        </pre>
      </div>
    </section>
  );
}

// Typography Section
function TypographySection() {
  const typeScale = [
    {
      class: "headline-xl",
      sample: "Breaking Verdict",
      css: "font-size: 4rem; font-weight: 700; letter-spacing: -0.03em;",
      usage: "Hero headlines, primary page titles"
    },
    {
      class: "headline-lg",
      sample: "How It Works",
      css: "font-size: 2.5rem; font-weight: 700; letter-spacing: -0.02em;",
      usage: "Section headings, major features"
    },
    {
      class: "headline-md",
      sample: "Deep Analysis",
      css: "font-size: 1.75rem; font-weight: 700; letter-spacing: -0.01em;",
      usage: "Card titles, subsections"
    },
    {
      class: "byline",
      sample: "AI-POWERED FACT VERIFICATION",
      css: "font-size: 0.875rem; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em;",
      usage: "Labels, tags, metadata"
    },
    {
      class: "body-text",
      sample: "Advanced machine learning algorithms analyze news articles and claims.",
      css: "font-size: 1.125rem; line-height: 1.8; font-weight: 400;",
      usage: "Article body, long-form content"
    },
  ];

  return (
    <section>
      <h2 className="headline-lg mb-8 neon-text">Typography Scale</h2>

      <div className="mb-12 bg-card border border-border p-8">
        <h3 className="headline-md text-xl mb-6 text-accent">Font Families</h3>
        <div className="space-y-6">
          <div>
            <p className="editorial-sans text-sm text-muted-foreground mb-2">Headlines & Serif</p>
            <p className="text-4xl" style={{ fontFamily: "var(--font-editorial-serif)" }}>
              Libre Baskerville
            </p>
            <code className="editorial-mono text-xs text-muted-foreground mt-2 block">
              font-family: var(--font-editorial-serif);
            </code>
          </div>
          
          <div>
            <p className="editorial-sans text-sm text-muted-foreground mb-2">Body & Sans</p>
            <p className="text-4xl editorial-sans">
              Inter
            </p>
            <code className="editorial-mono text-xs text-muted-foreground mt-2 block">
              font-family: var(--font-editorial-sans);
            </code>
          </div>
          
          <div>
            <p className="editorial-sans text-sm text-muted-foreground mb-2">Code & Evidence</p>
            <p className="text-4xl editorial-mono">
              JetBrains Mono
            </p>
            <code className="editorial-mono text-xs text-muted-foreground mt-2 block">
              font-family: var(--font-editorial-mono);
            </code>
          </div>
        </div>
      </div>

      <h3 className="headline-md text-xl mb-6 text-accent">Type Scale</h3>
      <div className="space-y-8">
        {typeScale.map((type) => (
          <motion.div
            key={type.class}
            whileHover={{ x: 4 }}
            className="border-l-4 border-accent pl-6 py-4 bg-card/50"
          >
            <div className={type.class}>{type.sample}</div>
            <div className="mt-4 space-y-2">
              <code className="editorial-mono text-sm bg-muted px-3 py-1 rounded inline-block">
                .{type.class}
              </code>
              <p className="editorial-sans text-sm text-muted-foreground">
                {type.usage}
              </p>
              <pre className="editorial-mono text-xs text-muted-foreground bg-background p-3 rounded overflow-x-auto">
                {type.css}
              </pre>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// Components Section
function ComponentsSection() {
  return (
    <section>
      <h2 className="headline-lg mb-8 neon-text">Components</h2>

      {/* Buttons */}
      <div className="mb-12">
        <h3 className="headline-md text-xl mb-6 text-accent">Buttons</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <ButtonShowcase
            variant="Primary CTA"
            code={`<button className="px-8 py-4 bg-accent text-accent-foreground editorial-sans font-semibold neon-glow">
  Start Analysis
</button>`}
          >
            <button className="px-8 py-4 bg-accent text-accent-foreground editorial-sans font-semibold neon-glow">
              Start Analysis
            </button>
          </ButtonShowcase>

          <ButtonShowcase
            variant="Secondary"
            code={`<button className="px-8 py-4 border-2 border-accent editorial-sans font-semibold hover:bg-accent hover:text-accent-foreground transition-colors">
  View Archives
</button>`}
          >
            <button className="px-8 py-4 border-2 border-accent editorial-sans font-semibold hover:bg-accent hover:text-accent-foreground transition-colors">
              View Archives
            </button>
          </ButtonShowcase>

          <ButtonShowcase
            variant="Ghost"
            code={`<button className="px-6 py-3 editorial-sans text-accent hover:bg-accent/10 transition-colors">
  Learn More
</button>`}
          >
            <button className="px-6 py-3 editorial-sans text-accent hover:bg-accent/10 transition-colors">
              Learn More
            </button>
          </ButtonShowcase>

          <ButtonShowcase
            variant="Icon Button"
            code={`<button className="w-12 h-12 flex items-center justify-center border-2 border-accent hover:bg-accent hover:text-accent-foreground transition-colors">
  <ArrowRight className="w-5 h-5" />
</button>`}
          >
            <button className="w-12 h-12 flex items-center justify-center border-2 border-accent hover:bg-accent hover:text-accent-foreground transition-colors">
              <ArrowRight className="w-5 h-5" />
            </button>
          </ButtonShowcase>
        </div>
      </div>

      {/* Cards */}
      <div className="mb-12">
        <h3 className="headline-md text-xl mb-6 text-accent">Cards</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border border-border bg-card p-6">
            <h4 className="headline-md text-lg mb-3">Standard Card</h4>
            <p className="editorial-sans text-muted-foreground mb-4">
              Basic card component with border and background.
            </p>
            <pre className="editorial-mono text-xs bg-background p-3 rounded overflow-x-auto">
{`<div className="border border-border bg-card p-6">
  Content
</div>`}
            </pre>
          </div>

          <div className="border border-border bg-card p-6 hologram">
            <h4 className="headline-md text-lg mb-3">Hologram Card</h4>
            <p className="editorial-sans text-muted-foreground mb-4">
              Card with glassmorphism and neon border.
            </p>
            <pre className="editorial-mono text-xs bg-background p-3 rounded overflow-x-auto">
{`<div className="border border-border bg-card p-6 hologram">
  Content
</div>`}
            </pre>
          </div>

          <div className="border-2 border-accent bg-card p-6 neon-glow">
            <h4 className="headline-md text-lg mb-3">Elevated Card</h4>
            <p className="editorial-sans text-muted-foreground mb-4">
              Featured card with neon glow effect.
            </p>
            <pre className="editorial-mono text-xs bg-background p-3 rounded overflow-x-auto">
{`<div className="border-2 border-accent bg-card p-6 neon-glow">
  Content
</div>`}
            </pre>
          </div>

          <div className="border border-border bg-card p-6 paper-texture">
            <h4 className="headline-md text-lg mb-3">Paper Card</h4>
            <p className="editorial-sans text-muted-foreground mb-4">
              Editorial card with subtle paper texture.
            </p>
            <pre className="editorial-mono text-xs bg-background p-3 rounded overflow-x-auto">
{`<div className="border border-border bg-card p-6 paper-texture">
  Content
</div>`}
            </pre>
          </div>
        </div>
      </div>

      {/* Verdict Banners */}
      <div className="mb-12">
        <h3 className="headline-md text-xl mb-6 text-accent">Verdict Banners</h3>
        <div className="space-y-4">
          <VerdictBanner verdict="true" />
          <VerdictBanner verdict="mostly_true" />
          <VerdictBanner verdict="mixed" />
          <VerdictBanner verdict="misleading" />
          <VerdictBanner verdict="false" />
          <VerdictBanner verdict="unsupported" />
        </div>
      </div>

      {/* Alert Cards */}
      <div className="mb-12">
        <h3 className="headline-md text-xl mb-6 text-accent">Alert Cards</h3>
        <div className="space-y-4">
          <AlertCard type="info" title="Information" message="This is an informational alert." />
          <AlertCard type="success" title="Success" message="Operation completed successfully." />
          <AlertCard type="warning" title="Warning" message="Please review this warning message." />
          <AlertCard type="error" title="Error" message="An error occurred during processing." />
        </div>
      </div>

      {/* Tables */}
      <div className="mb-12">
        <h3 className="headline-md text-xl mb-6 text-accent">Tables</h3>
        <div className="border border-border overflow-hidden">
          <table className="w-full">
            <thead className="bg-secondary border-b-2 border-accent/30">
              <tr>
                <th className="px-6 py-4 text-left byline text-foreground">Analysis ID</th>
                <th className="px-6 py-4 text-left byline text-foreground">Verdict</th>
                <th className="px-6 py-4 text-left byline text-foreground">Confidence</th>
                <th className="px-6 py-4 text-left byline text-foreground">Date</th>
              </tr>
            </thead>
            <tbody className="bg-card">
              <tr className="border-b border-border hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4 editorial-mono text-sm">#A1234</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded text-xs font-semibold bg-editorial-verified/20 text-editorial-verified">
                    TRUE
                  </span>
                </td>
                <td className="px-6 py-4 editorial-sans">94.7%</td>
                <td className="px-6 py-4 editorial-sans text-muted-foreground">2024-03-15</td>
              </tr>
              <tr className="border-b border-border hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4 editorial-mono text-sm">#A1235</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded text-xs font-semibold bg-editorial-disputed/20 text-editorial-disputed">
                    FALSE
                  </span>
                </td>
                <td className="px-6 py-4 editorial-sans">87.3%</td>
                <td className="px-6 py-4 editorial-sans text-muted-foreground">2024-03-14</td>
              </tr>
              <tr className="hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4 editorial-mono text-sm">#A1236</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded text-xs font-semibold bg-editorial-neutral/20 text-editorial-neutral">
                    MIXED
                  </span>
                </td>
                <td className="px-6 py-4 editorial-sans">62.1%</td>
                <td className="px-6 py-4 editorial-sans text-muted-foreground">2024-03-13</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

// Animations Section
function AnimationsSection() {
  return (
    <section>
      <h2 className="headline-lg mb-8 neon-text">Animations & Effects</h2>

      <div className="space-y-12">
        <div>
          <h3 className="headline-md text-xl mb-6 text-accent">Hover States</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="border border-border bg-card p-8 text-center cursor-pointer"
            >
              <p className="editorial-sans">Scale Transform</p>
              <code className="editorial-mono text-xs text-muted-foreground">whileHover: scale 1.05</code>
            </motion.div>

            <motion.div
              whileHover={{ y: -4 }}
              className="border border-border bg-card p-8 text-center cursor-pointer"
            >
              <p className="editorial-sans">Lift Effect</p>
              <code className="editorial-mono text-xs text-muted-foreground">whileHover: translateY -4px</code>
            </motion.div>

            <motion.div
              whileHover={{ boxShadow: "0 0 30px rgba(99, 232, 255, 0.5)" }}
              className="border border-border bg-card p-8 text-center cursor-pointer"
            >
              <p className="editorial-sans">Neon Glow</p>
              <code className="editorial-mono text-xs text-muted-foreground">whileHover: boxShadow glow</code>
            </motion.div>
          </div>
        </div>

        <div>
          <h3 className="headline-md text-xl mb-6 text-accent">Loading States</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-border bg-card p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
                <span className="editorial-sans">Processing...</span>
              </div>
              <pre className="editorial-mono text-xs bg-background p-3 rounded">
{`<div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />`}
              </pre>
            </div>

            <div className="border border-border bg-card p-8">
              <div className="space-y-3 mb-4">
                <div className="h-4 bg-muted rounded animate-pulse" />
                <div className="h-4 bg-muted rounded animate-pulse w-3/4" />
                <div className="h-4 bg-muted rounded animate-pulse w-1/2" />
              </div>
              <pre className="editorial-mono text-xs bg-background p-3 rounded">
{`<div className="h-4 bg-muted rounded animate-pulse" />`}
              </pre>
            </div>
          </div>
        </div>

        <div>
          <h3 className="headline-md text-xl mb-6 text-accent">Entrance Animations</h3>
          <div className="border border-border bg-card p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-4"
            >
              <p className="editorial-sans mb-2">Fade In + Slide Up</p>
            </motion.div>
            <pre className="editorial-mono text-xs bg-background p-3 rounded overflow-x-auto">
{`<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5 }}
>
  Content
</motion.div>`}
            </pre>
          </div>
        </div>

        <div>
          <h3 className="headline-md text-xl mb-6 text-accent">Lottie Animation References</h3>
          <div className="border border-border bg-card p-8">
            <div className="space-y-4">
              {[
                { name: "cutout-float.json", desc: "Floating newspaper cutouts with torn edges" },
                { name: "scan-grid.json", desc: "Vertical neon scanning grid effect" },
                { name: "fold-open.json", desc: "Paper fold-open animation for analysis start" },
                { name: "ink-dust.json", desc: "Floating ink particle dust effect" },
                { name: "ticker-scroll.json", desc: "Animated headline ticker scrolling" },
                { name: "hologram-reveal.json", desc: "Holographic verdict reveal bloom" },
                { name: "data-pulse.json", desc: "Data processing pulse waves" },
                { name: "logo-eyelens.json", desc: "Animated logo with eye/lens effect" },
              ].map((anim) => (
                <div key={anim.name} className="flex items-start gap-3 pb-4 border-b border-border last:border-0">
                  <Sparkles className="w-5 h-5 text-accent mt-1" />
                  <div>
                    <code className="editorial-mono text-sm font-semibold text-accent">{anim.name}</code>
                    <p className="editorial-sans text-sm text-muted-foreground mt-1">{anim.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Grid System Section
function GridSystemSection() {
  return (
    <section>
      <h2 className="headline-lg mb-8 neon-text">Grid System & Spacing</h2>

      <div className="space-y-12">
        <div>
          <h3 className="headline-md text-xl mb-6 text-accent">Container System</h3>
          <div className="border border-border bg-card p-8">
            <div className="space-y-4">
              <div className="bg-accent/10 border-2 border-accent p-4">
                <code className="editorial-mono text-sm">.container mx-auto px-4</code>
                <p className="editorial-sans text-sm text-muted-foreground mt-2">
                  Max-width responsive container with auto margins
                </p>
              </div>
              
              <pre className="editorial-mono text-xs bg-background p-4 rounded">
{`/* Responsive Breakpoints */
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px`}
              </pre>
            </div>
          </div>
        </div>

        <div>
          <h3 className="headline-md text-xl mb-6 text-accent">Grid Layouts</h3>
          <div className="space-y-6">
            <div>
              <p className="editorial-sans text-sm text-muted-foreground mb-4">2-Column Editorial</p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-accent/10 border border-accent p-6 text-center">
                  <p className="editorial-sans">Article Content</p>
                </div>
                <div className="bg-accent/10 border border-accent p-6 text-center">
                  <p className="editorial-sans">Evidence Rail</p>
                </div>
              </div>
              <code className="editorial-mono text-xs text-muted-foreground mt-2 block">
                grid md:grid-cols-2 gap-6
              </code>
            </div>

            <div>
              <p className="editorial-sans text-sm text-muted-foreground mb-4">3-Column Features</p>
              <div className="grid md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-accent/10 border border-accent p-6 text-center">
                    <p className="editorial-sans">Feature {i}</p>
                  </div>
                ))}
              </div>
              <code className="editorial-mono text-xs text-muted-foreground mt-2 block">
                grid md:grid-cols-3 gap-6
              </code>
            </div>

            <div>
              <p className="editorial-sans text-sm text-muted-foreground mb-4">4-Column Stats</p>
              <div className="grid md:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-accent/10 border border-accent p-6 text-center">
                    <p className="editorial-sans">Stat {i}</p>
                  </div>
                ))}
              </div>
              <code className="editorial-mono text-xs text-muted-foreground mt-2 block">
                grid md:grid-cols-4 gap-6
              </code>
            </div>
          </div>
        </div>

        <div>
          <h3 className="headline-md text-xl mb-6 text-accent">Spacing Scale</h3>
          <div className="border border-border bg-card p-8">
            <div className="space-y-4">
              {[
                { value: "2", px: "0.5rem (8px)", usage: "Tight spacing" },
                { value: "4", px: "1rem (16px)", usage: "Small spacing" },
                { value: "6", px: "1.5rem (24px)", usage: "Medium spacing" },
                { value: "8", px: "2rem (32px)", usage: "Large spacing" },
                { value: "12", px: "3rem (48px)", usage: "Section spacing" },
                { value: "16", px: "4rem (64px)", usage: "Major section spacing" },
                { value: "20", px: "5rem (80px)", usage: "Hero spacing" },
              ].map((space) => (
                <div key={space.value} className="flex items-center gap-4">
                  <div 
                    className="bg-accent h-6" 
                    style={{ width: `${parseInt(space.value) * 4}px` }}
                  />
                  <div className="flex-1">
                    <code className="editorial-mono text-sm">{space.value}</code>
                    <span className="editorial-sans text-sm text-muted-foreground ml-4">
                      {space.px}
                    </span>
                    <span className="editorial-sans text-sm text-muted-foreground ml-4">
                      — {space.usage}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Effects Section
function EffectsSection() {
  return (
    <section>
      <h2 className="headline-lg mb-8 neon-text">Effects & Overlays</h2>

      <div className="space-y-12">
        <div>
          <h3 className="headline-md text-xl mb-6 text-accent">Glassmorphism</h3>
          <div className="relative h-64 bg-gradient-to-br from-accent/20 to-editorial-gold/20 rounded-lg overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="hologram p-8 max-w-md">
                <h4 className="headline-md text-lg mb-3">Hologram Effect</h4>
                <p className="editorial-sans text-sm text-muted-foreground">
                  Semi-transparent background with blur and neon border
                </p>
                <pre className="editorial-mono text-xs bg-background/50 p-3 rounded mt-4">
                  .hologram
                </pre>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="headline-md text-xl mb-6 text-accent">Paper Texture</h3>
          <div className="paper-texture border border-border bg-card p-12 rounded-lg">
            <p className="editorial-sans text-center">
              Subtle horizontal line texture overlay for editorial feel
            </p>
            <pre className="editorial-mono text-xs bg-background p-3 rounded mt-4 text-center">
              .paper-texture
            </pre>
          </div>
        </div>

        <div>
          <h3 className="headline-md text-xl mb-6 text-accent">Neon Glows</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-accent bg-card p-8 text-center neon-glow">
              <p className="editorial-sans mb-2">Standard Glow</p>
              <code className="editorial-mono text-xs">.neon-glow</code>
            </div>

            <div className="border border-accent bg-card p-8 text-center">
              <p className="editorial-sans mb-2 neon-text">Text Glow</p>
              <code className="editorial-mono text-xs">.neon-text</code>
            </div>

            <div className="border-2 border-accent bg-card p-8 text-center" style={{
              boxShadow: "0 0 30px rgba(99, 232, 255, 0.5), 0 0 60px rgba(99, 232, 255, 0.3)"
            }}>
              <p className="editorial-sans mb-2">Intense Glow</p>
              <code className="editorial-mono text-xs">Custom shadow</code>
            </div>
          </div>
        </div>

        <div>
          <h3 className="headline-md text-xl mb-6 text-accent">Animated Borders</h3>
          <div className="border border-border bg-card p-8">
            <div className="relative p-8 border-2 border-accent overflow-hidden">
              <div className="absolute inset-0 border-4 border-transparent animate-pulse" style={{
                borderImage: "linear-gradient(90deg, #63E8FF, #B698FF, #63E8FF) 1",
              }} />
              <p className="editorial-sans text-center relative z-10">
                Animated gradient border with pulse effect
              </p>
            </div>
            <pre className="editorial-mono text-xs bg-background p-3 rounded mt-4">
{`/* Animated border gradient */
border-image: linear-gradient(90deg, 
  var(--accent), 
  var(--editorial-gold), 
  var(--accent)
) 1;
animation: pulse 2s ease-in-out infinite;`}
            </pre>
          </div>
        </div>

        <div>
          <h3 className="headline-md text-xl mb-6 text-accent">Background Layers</h3>
          <div className="border border-border bg-card p-8">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Layers className="w-5 h-5 text-accent" />
                <span className="editorial-sans">Layer 1: Newspaper Cutout Float</span>
              </div>
              <div className="flex items-center gap-3">
                <Layers className="w-5 h-5 text-accent" />
                <span className="editorial-sans">Layer 2: Neon Scan Grids</span>
              </div>
              <div className="flex items-center gap-3">
                <Layers className="w-5 h-5 text-accent" />
                <span className="editorial-sans">Layer 3: Press Ink Dust</span>
              </div>
              <div className="flex items-center gap-3">
                <Layers className="w-5 h-5 text-accent" />
                <span className="editorial-sans">Layer 4: Hologram Flicker Points</span>
              </div>
              <div className="flex items-center gap-3">
                <Layers className="w-5 h-5 text-accent" />
                <span className="editorial-sans">Layer 5: Live Headline Ticker</span>
              </div>
            </div>
            <p className="editorial-sans text-sm text-muted-foreground mt-6">
              All background layers respect prefers-reduced-motion for accessibility
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Helper Components
function ButtonShowcase({ variant, code, children }: { variant: string; code: string; children: React.ReactNode }) {
  return (
    <div className="border border-border bg-card p-6">
      <p className="editorial-sans text-sm text-muted-foreground mb-4">{variant}</p>
      <div className="mb-4">{children}</div>
      <pre className="editorial-mono text-xs bg-background p-3 rounded overflow-x-auto">
        {code}
      </pre>
    </div>
  );
}

function VerdictBanner({ verdict }: { verdict: string }) {
  const verdictStyles: Record<string, { bg: string; text: string; border: string; label: string }> = {
    true: { 
      bg: "bg-editorial-verified/20", 
      text: "text-editorial-verified", 
      border: "border-editorial-verified", 
      label: "TRUE" 
    },
    mostly_true: { 
      bg: "bg-editorial-verified/10", 
      text: "text-editorial-verified", 
      border: "border-editorial-verified/70", 
      label: "MOSTLY TRUE" 
    },
    mixed: { 
      bg: "bg-editorial-neutral/20", 
      text: "text-editorial-neutral", 
      border: "border-editorial-neutral", 
      label: "MIXED" 
    },
    misleading: { 
      bg: "bg-editorial-disputed/10", 
      text: "text-editorial-disputed", 
      border: "border-editorial-disputed/70", 
      label: "MISLEADING" 
    },
    false: { 
      bg: "bg-editorial-disputed/20", 
      text: "text-editorial-disputed", 
      border: "border-editorial-disputed", 
      label: "FALSE" 
    },
    unsupported: { 
      bg: "bg-muted", 
      text: "text-muted-foreground", 
      border: "border-border", 
      label: "UNSUPPORTED" 
    },
  };

  const style = verdictStyles[verdict];

  return (
    <div className={`border-l-4 ${style.border} ${style.bg} p-6`}>
      <div className="flex items-center justify-between">
        <div>
          <span className={`byline ${style.text}`}>{style.label}</span>
          <p className="editorial-sans text-sm text-muted-foreground mt-2">
            Verdict banner for {verdict.replace("_", " ")} classification
          </p>
        </div>
        <ChevronRight className={`w-6 h-6 ${style.text}`} />
      </div>
    </div>
  );
}

function AlertCard({ type, title, message }: { type: string; title: string; message: string }) {
  const alertStyles: Record<string, { icon: any; bg: string; text: string; border: string }> = {
    info: { icon: Info, bg: "bg-blue-500/10", text: "text-blue-500", border: "border-blue-500/30" },
    success: { icon: CheckCircle, bg: "bg-editorial-verified/10", text: "text-editorial-verified", border: "border-editorial-verified/30" },
    warning: { icon: AlertCircle, bg: "bg-editorial-gold/10", text: "text-editorial-gold", border: "border-editorial-gold/30" },
    error: { icon: XCircle, bg: "bg-editorial-disputed/10", text: "text-editorial-disputed", border: "border-editorial-disputed/30" },
  };

  const style = alertStyles[type];
  const Icon = style.icon;

  return (
    <div className={`border ${style.border} ${style.bg} p-4 rounded-lg flex items-start gap-3`}>
      <Icon className={`w-5 h-5 ${style.text} mt-0.5`} />
      <div>
        <h5 className={`editorial-sans font-semibold ${style.text} mb-1`}>{title}</h5>
        <p className="editorial-sans text-sm text-muted-foreground">{message}</p>
      </div>
    </div>
  );
}

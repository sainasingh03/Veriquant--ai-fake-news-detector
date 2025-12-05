"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Twitter } from "lucide-react";
import Masthead from "@/components/editorial/Masthead";
import PaperCard from "@/components/editorial/PaperCard";
import PaperFiberBackground from "@/components/PaperFiberBackground";

const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Saina Singh",
    role: "Chief Investigator — Truth Verification Desk",
    title: "Lead Developer & Principal Contributor",
    bio: "Directed complete project architecture (Frontend + Backend + ML). Designed the CyberPress Cutout UI futuristic theme. Created analyzer flow, verdict schema integration & UX animations. Managed team tasks, documentation, testing & final deployment. Integrated ML microservice, database schema & API workflows.",
    email: "saina.singh@veriquant.ai",
    linkedin: "https://linkedin.com/in/sainasingh",
    twitter: "@sainasingh",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/sainasingh-1764954205801.jpg?width=8000&height=8000&resize=contain",
  },
  {
    id: 2,
    name: "Mohd. Farhan Ansari",
    role: "Data Integrity Officer — Verification Infrastructure",
    title: "Backend & Database Contributor",
    bio: "Assisted in building API layer & backend routing. Helped draft database schema and relations. Contributed to API testing & data validation logic. Added admin control logic & role management support.",
    email: "farhan.ansari@veriquant.ai",
    linkedin: "https://linkedin.com/in/farhanansari",
    twitter: "@farhanansari",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/WhatsApp-Image-2025-12-05-at-22.51.40_904332ed-1764955294929.jpg?width=8000&height=8000&resize=contain",
  },
  {
    id: 3,
    name: "Iqra Siqqique",
    role: "Report Analyst — Information Evidence Bureau",
    title: "Research & Documentation Analyst",
    bio: "Supported research on fake news categories & ML datasets. Drafted several documentation sections and functional reports. Helped create examples, test cases & evidence structuring. Contributed to the About/Project Background section.",
    email: "iqra.siqqique@veriquant.ai",
    linkedin: "https://linkedin.com/in/iqrasiqqique",
    twitter: "@iqrasiqqique",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/WhatsApp-Image-2025-12-05-at-22.38.00_ae2efdc8-1764955006343.jpg?width=8000&height=8000&resize=contain",
  },
  {
    id: 4,
    name: "Yogita Tiwari",
    role: "Visual Editor — Digital Storytelling Desk",
    title: "Frontend & UI Supporting Contributor",
    bio: "Assisted in UI layout design & styling consistency. Contributed to team section design, visuals & formatting. Helped refine page responsiveness and user flows. Organized content structure for Home, About & Team pages.",
    email: "yogita.tiwari@veriquant.ai",
    linkedin: "https://linkedin.com/in/yogitatiwari",
    twitter: "@yogitatiwari",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/WhatsApp-Image-2025-12-05-at-22.45.25_9b0d1f9b-1764954966049.jpg?width=8000&height=8000&resize=contain",
  },
  {
    id: 5,
    name: "Shreya Pal",
    role: "Fact Review Specialist — Accuracy Monitoring Unit",
    title: "Testing & Quality Reviewer",
    bio: "Performed testing of analyzer inputs & model outputs. Helped identify edge cases & UI bugs. Contributed to quality checking of final pages. Assisted in validating verdict accuracy & report readability.",
    email: "shreya.pal@veriquant.ai",
    linkedin: "https://linkedin.com/in/shreyapal",
    twitter: "@shreyapal",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/WhatsApp-Image-2025-11-27-at-21.08.22_ba6cf5f6-1764954244810.jpg?width=8000&height=8000&resize=contain",
  },
];

export default function TeamPage() {
  return (
    <div className="min-h-screen">
      <PaperFiberBackground />
      <Masthead />
      
      <main className="relative z-10 container mx-auto px-4 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="headline-xl mb-6">Editorial Board</h1>
          <p className="text-xl editorial-sans text-muted-foreground max-w-3xl mx-auto">
            Meet the team behind VERIQUANT — combining journalistic integrity with 
            cutting-edge technology to combat misinformation.
          </p>
        </motion.div>

        {/* Lead Developer Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="max-w-5xl mx-auto mb-16"
        >
          <PaperCard variant="bordered" className="p-8 border-2 border-accent">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Photo */}
              <div className="overflow-hidden border-2 border-foreground">
                <img
                  src={TEAM_MEMBERS[0].image}
                  alt={TEAM_MEMBERS[0].name}
                  className="w-full aspect-square object-cover grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>

              {/* Info */}
              <div className="md:col-span-2 border-l-4 border-accent pl-6">
                <div className="byline text-xs text-accent mb-2">
                  PROJECT LEAD
                </div>
                <h2 className="headline-lg text-3xl mb-2">{TEAM_MEMBERS[0].name}</h2>
                <p className="byline text-sm text-accent mb-4">{TEAM_MEMBERS[0].role}</p>
                <p className="editorial-sans text-sm text-muted-foreground mb-6 leading-relaxed">
                  {TEAM_MEMBERS[0].bio}
                </p>
                <div className="bg-muted/50 p-4 border-l-2 border-accent">
                  <p className="editorial-serif text-sm italic">
                    "The project foundation, design clarity, structure, and deployment strategy 
                    were led entirely by Saina — making her the main architect and driving force of VERIQUANT."
                  </p>
                </div>

                {/* Contact Links */}
                <div className="flex items-center gap-3 mt-6">
                  <a
                    href={`mailto:${TEAM_MEMBERS[0].email}`}
                    className="text-muted-foreground hover:text-accent transition-colors"
                    title="Email"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                  <a
                    href={TEAM_MEMBERS[0].linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent transition-colors"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={`https://twitter.com/${TEAM_MEMBERS[0].twitter.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent transition-colors"
                    title="Twitter"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </PaperCard>
        </motion.div>

        {/* Contributing Team Members */}
        <div className="max-w-7xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="headline-lg text-center mb-12"
          >
            Contributing Team
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.slice(1).map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <PaperCard variant="bordered" className="p-5 h-full hover:border-accent transition-colors">
                  {/* Photo */}
                  <div className="mb-4 overflow-hidden border-2 border-foreground">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full aspect-square object-cover grayscale hover:grayscale-0 transition-all duration-300"
                    />
                  </div>

                  {/* Info */}
                  <div className="border-t-2 border-foreground pt-4">
                    <h3 className="headline-md text-lg mb-1">{member.name}</h3>
                    <p className="byline text-xs text-muted-foreground mb-2">{member.title}</p>
                    <p className="byline text-xs text-accent mb-3">{member.role}</p>
                    <p className="editorial-sans text-xs text-muted-foreground mb-4 leading-relaxed">
                      {member.bio}
                    </p>

                    {/* Contact Links */}
                    <div className="flex items-center gap-3 pt-3 border-t border-border">
                      <a
                        href={`mailto:${member.email}`}
                        className="text-muted-foreground hover:text-accent transition-colors"
                        title="Email"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-accent transition-colors"
                        title="LinkedIn"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                      <a
                        href={`https://twitter.com/${member.twitter.replace('@', '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-accent transition-colors"
                        title="Twitter"
                      >
                        <Twitter className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </PaperCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-20 max-w-4xl mx-auto"
        >
          <PaperCard variant="bordered" className="p-12 text-center border-2 border-foreground">
            <h2 className="headline-lg mb-6">Our Mission</h2>
            <p className="body-text text-muted-foreground mb-6">
              At VERIQUANT, we believe in the power of truth. Our team combines technical 
              expertise with dedication to provide accurate, AI-powered fact-checking services.
            </p>
            <p className="editorial-sans text-sm text-muted-foreground">
              We're committed to transparency, accountability, and helping people make 
              informed decisions in an age of information overload. Together, we've built 
              a comprehensive verification system from the ground up — covering frontend design, 
              backend infrastructure, machine learning models, and quality assurance.
            </p>
          </PaperCard>
        </motion.div>
      </main>
    </div>
  );
}
"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Twitter } from "lucide-react";
import Masthead from "@/components/editorial/Masthead";
import PaperCard from "@/components/editorial/PaperCard";
import PaperFiberBackground from "@/components/PaperFiberBackground";

const TEAM_MEMBERS = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    role: "Chief Editor",
    bio: "Former investigative journalist with 15+ years experience in fact-checking and digital media verification.",
    email: "s.chen@veriquant.ai",
    linkedin: "https://linkedin.com/in/sarahchen",
    twitter: "@sarahchen",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Dr. Marcus Rodriguez",
    role: "Lead AI Researcher",
    bio: "PhD in Machine Learning from MIT. Specializes in natural language processing and misinformation detection algorithms.",
    email: "m.rodriguez@veriquant.ai",
    linkedin: "https://linkedin.com/in/marcusrodriguez",
    twitter: "@mrodriguez",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Emily Thompson",
    role: "Senior Fact Checker",
    bio: "Award-winning journalist with expertise in political fact-checking and source verification.",
    email: "e.thompson@veriquant.ai",
    linkedin: "https://linkedin.com/in/emilythompson",
    twitter: "@ethompson",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "James Park",
    role: "Technology Director",
    bio: "Full-stack engineer with background in building scalable verification systems for major news organizations.",
    email: "j.park@veriquant.ai",
    linkedin: "https://linkedin.com/in/jamespark",
    twitter: "@jpark",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Dr. Aisha Patel",
    role: "Research Scientist",
    bio: "Computer science researcher focused on deep learning applications for media authenticity verification.",
    email: "a.patel@veriquant.ai",
    linkedin: "https://linkedin.com/in/aishapatel",
    twitter: "@apatel",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=400&fit=crop",
  },
  {
    id: 6,
    name: "Michael Zhang",
    role: "Data Analyst",
    bio: "Specializes in statistical analysis and pattern recognition in large-scale misinformation datasets.",
    email: "m.zhang@veriquant.ai",
    linkedin: "https://linkedin.com/in/michaelzhang",
    twitter: "@mzhang",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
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
            Our team combines journalistic integrity with cutting-edge technology 
            to combat misinformation and promote truth in digital media.
          </p>
        </motion.div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <PaperCard variant="bordered" className="p-6 h-full hover:border-accent transition-colors">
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
                  <h3 className="headline-md text-xl mb-1">{member.name}</h3>
                  <p className="byline text-xs text-accent mb-3">{member.role}</p>
                  <p className="editorial-sans text-sm text-muted-foreground mb-4">
                    {member.bio}
                  </p>

                  {/* Contact Links */}
                  <div className="flex items-center gap-3 pt-4 border-t border-border">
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

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-20 max-w-4xl mx-auto"
        >
          <PaperCard variant="bordered" className="p-12 text-center">
            <h2 className="headline-lg mb-6">Our Mission</h2>
            <p className="body-text text-muted-foreground">
              At VERIQUANT, we believe in the power of truth. Our editorial board 
              combines decades of journalistic experience with state-of-the-art AI 
              technology to provide accurate, unbiased fact-checking services. We're 
              committed to transparency, accountability, and helping people make 
              informed decisions in an age of information overload.
            </p>
          </PaperCard>
        </motion.div>
      </main>
    </div>
  );
}

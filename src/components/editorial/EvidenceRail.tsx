"use client";

import { motion } from "framer-motion";
import { ExternalLink, User, Calendar, Hash } from "lucide-react";
import PaperCard from "./PaperCard";

interface Evidence {
  id: string;
  type: "source" | "claim" | "fact" | "contradiction";
  title: string;
  description: string;
  url?: string;
  author?: string;
  date?: string;
  reliability?: number;
}

interface EvidenceRailProps {
  evidence: Evidence[];
}

const EVIDENCE_ICONS = {
  source: ExternalLink,
  claim: Hash,
  fact: User,
  contradiction: Calendar,
};

export default function EvidenceRail({ evidence }: EvidenceRailProps) {
  return (
    <aside className="space-y-4">
      <div className="border-b-2 border-foreground pb-2 mb-4">
        <h2 className="byline text-sm font-bold">EVIDENCE TRAIL</h2>
        <p className="text-xs text-muted-foreground mt-1 editorial-sans">
          {evidence.length} sources analyzed
        </p>
      </div>

      <div className="space-y-3">
        {evidence.map((item, index) => {
          const Icon = EVIDENCE_ICONS[item.type] || ExternalLink;
          
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <PaperCard variant="bordered" className="p-4 hover:border-accent transition-colors">
                <div className="flex items-start gap-3">
                  <Icon className="w-4 h-4 text-accent shrink-0 mt-1" />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-semibold editorial-serif mb-1 line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground editorial-sans line-clamp-2 mb-2">
                      {item.description}
                    </p>
                    
                    {item.reliability !== undefined && (
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex-1 h-1 bg-border rounded-full overflow-hidden">
                          <div
                            className="h-full bg-accent"
                            style={{ width: `${item.reliability * 100}%` }}
                          />
                        </div>
                        <span className="text-xs byline">
                          {Math.round(item.reliability * 100)}%
                        </span>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      {item.author && (
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {item.author}
                        </span>
                      )}
                      {item.date && (
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {item.date}
                        </span>
                      )}
                    </div>
                    
                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs byline text-accent hover:underline mt-2 inline-flex items-center gap-1"
                      >
                        View Source
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </PaperCard>
            </motion.div>
          );
        })}
      </div>
    </aside>
  );
}

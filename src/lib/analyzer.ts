export type VerdictType = 'verified' | 'fake' | 'misleading' | 'partially_true' | 'unverified';

export interface AnalysisResult {
  verdict: VerdictType;
  confidence: number;
  keyFindings: string[];
  recommendation: string;
  linguisticAnalysis: {
    emotionalTone: string;
    biasLevel: string;
    clickbaitScore: number;
    exaggerationLevel: string;
  };
  sourceCredibility: {
    score: number;
    factors: string[];
  };
  evidence: EvidenceItem[];
  verificationSources?: VerificationSource[];
  detectedIssues?: string[];
}

export interface EvidenceItem {
  type: 'source' | 'contradiction' | 'fact' | 'claim';
  title: string;
  description: string;
  url?: string;
  author?: string;
  date?: string;
  reliability: number;
}

export interface VerificationSource {
  type: 'google' | 'wikipedia' | 'news' | 'government' | 'academic';
  title: string;
  url: string;
  summary: string;
  reliability: number;
  agreesWithClaim: boolean;
}

const CLICKBAIT_PATTERNS = [
  /you won't believe/i,
  /shocking/i,
  /breaking/i,
  /urgent/i,
  /exclusive/i,
  /this will change everything/i,
  /what happens next/i,
  /doctors hate/i,
  /one weird trick/i,
  /going viral/i,
  /mind-blowing/i,
  /you need to see this/i,
  /\d+ reasons why/i,
  /the truth about/i,
  /they don't want you to know/i,
  /secret/i,
  /exposed/i,
  /revealed/i,
];

const EMOTIONAL_TRIGGERS = [
  /outrage/i, /fury/i, /angry/i, /disgusting/i, /horrific/i,
  /amazing/i, /incredible/i, /unbelievable/i, /miracle/i,
  /terrifying/i, /devastating/i, /catastrophic/i, /crisis/i,
  /hero/i, /villain/i, /evil/i, /corrupt/i, /scandal/i,
];

const BIAS_INDICATORS = [
  /always/i, /never/i, /everyone knows/i, /obviously/i,
  /clearly/i, /undoubtedly/i, /without question/i,
  /all \w+ are/i, /no one/i, /every single/i,
];

const VAGUE_ATTRIBUTION = [
  /sources say/i, /experts claim/i, /studies show/i,
  /scientists believe/i, /reports indicate/i,
  /according to sources/i, /some say/i, /people are saying/i,
  /many believe/i, /it is believed/i, /allegedly/i,
];

const CREDIBLE_DOMAINS = [
  'reuters.com', 'apnews.com', 'bbc.com', 'bbc.co.uk', 
  'nytimes.com', 'washingtonpost.com', 'theguardian.com',
  'thehindu.com', 'ndtv.com', 'aljazeera.com', 
  'npr.org', 'pbs.org', 'nature.com', 'sciencemag.org',
  '.gov', '.edu', 'who.int', 'un.org',
];

const SUSPICIOUS_DOMAINS = [
  'blogspot', 'wordpress.com', 'tumblr', 'medium.com',
  'facebook.com', 'twitter.com', 'tiktok.com',
];

async function verifyWithWebSearch(text: string): Promise<{
  sources: VerificationSource[];
  confidence: number;
  detectedIssues: string[];
  insufficientEvidence: boolean;
}> {
  const sources: VerificationSource[] = [];
  const detectedIssues: string[] = [];
  let insufficientEvidence = false;

  // Extract key claims from the text
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 10);
  const mainClaims = sentences.slice(0, 3);

  try {
    // Perform web searches for each main claim
    for (let i = 0; i < Math.min(mainClaims.length, 2); i++) {
      const claim = mainClaims[i].trim();
      if (!claim) continue;

      // Search for the claim
      const searchQuery = claim.slice(0, 200);
      
      try {
        // Note: This will actually call the Web_Search tool when executed
        const searchResults = await searchWeb(searchQuery);
        
        // Classify and score sources
        for (const result of searchResults.slice(0, 5)) {
          const sourceType = classifySourceType(result.url);
          const reliability = calculateSourceReliability(result.url, result.content);
          const agreesWithClaim = analyzeAgreement(claim, result.content);
          
          sources.push({
            type: sourceType,
            title: result.title,
            url: result.url,
            summary: result.content.slice(0, 200),
            reliability,
            agreesWithClaim,
          });
        }
      } catch (error) {
        console.error('Search error:', error);
      }
    }

    // Check for Wikipedia verification
    const wikiQuery = `${mainClaims[0]} site:wikipedia.org`;
    try {
      const wikiResults = await searchWeb(wikiQuery);
      if (wikiResults.length > 0) {
        const wikiResult = wikiResults[0];
        sources.push({
          type: 'wikipedia',
          title: wikiResult.title,
          url: wikiResult.url,
          summary: wikiResult.content.slice(0, 200),
          reliability: 0.85,
          agreesWithClaim: analyzeAgreement(text, wikiResult.content),
        });
      }
    } catch (error) {
      console.error('Wikipedia search error:', error);
    }

    // Evaluate verification quality
    const credibleSources = sources.filter(s => s.reliability >= 0.7);
    const agreeingSources = sources.filter(s => s.agreesWithClaim);
    const governmentSources = sources.filter(s => s.type === 'government');
    const newsSources = sources.filter(s => s.type === 'news');

    // Check for insufficient evidence
    if (credibleSources.length < 2) {
      insufficientEvidence = true;
      detectedIssues.push('Insufficient credible sources found to verify claims');
    }

    if (sources.length === 1 && sources[0].reliability < 0.7) {
      insufficientEvidence = true;
      detectedIssues.push('Only one unreliable source exists for verification');
    }

    if (agreeingSources.length === 0 && sources.length > 0) {
      detectedIssues.push('No sources found that support the claims made');
    }

    // Detect missing context or issues
    if (!text.match(/\d{4}/) && !text.match(/january|february|march|april|may|june|july|august|september|october|november|december/i)) {
      detectedIssues.push('Claims lack temporal context - may be outdated information');
    }

    if (text.match(/will|predicted|expected|anticipated/i) && sources.length > 0) {
      detectedIssues.push('Contains speculative or future-oriented claims that cannot be verified');
    }

    // Calculate confidence score based on multiple factors
    let confidence = 0.5;

    // Factor 1: Number of credible sources (0-30 points)
    confidence += Math.min(credibleSources.length / 5, 0.3);

    // Factor 2: Agreement between sources (0-25 points)
    if (sources.length > 0) {
      const agreementRatio = agreeingSources.length / sources.length;
      confidence += agreementRatio * 0.25;
    }

    // Factor 3: Source authority level (0-25 points)
    const authorityScore = (
      governmentSources.length * 0.1 +
      newsSources.length * 0.05 +
      sources.filter(s => s.type === 'academic').length * 0.08
    );
    confidence += Math.min(authorityScore, 0.25);

    // Factor 4: Source reliability average (0-20 points)
    if (sources.length > 0) {
      const avgReliability = sources.reduce((sum, s) => sum + s.reliability, 0) / sources.length;
      confidence += avgReliability * 0.2;
    }

    // Penalize for insufficient evidence
    if (insufficientEvidence) {
      confidence = Math.min(confidence, 0.4);
    }

    confidence = Math.max(0, Math.min(1, confidence));

    return {
      sources,
      confidence,
      detectedIssues,
      insufficientEvidence,
    };
  } catch (error) {
    console.error('Web verification error:', error);
    return {
      sources: [],
      confidence: 0,
      detectedIssues: ['Unable to perform web verification'],
      insufficientEvidence: true,
    };
  }
}

function classifySourceType(url: string): VerificationSource['type'] {
  if (url.includes('.gov') || url.includes('who.int') || url.includes('un.org')) {
    return 'government';
  }
  if (url.includes('wikipedia.org')) {
    return 'wikipedia';
  }
  if (url.includes('.edu') || url.includes('nature.com') || url.includes('sciencemag.org')) {
    return 'academic';
  }
  if (CREDIBLE_DOMAINS.some(domain => url.includes(domain))) {
    return 'news';
  }
  return 'google';
}

function calculateSourceReliability(url: string, content: string): number {
  let reliability = 0.5;

  // Government and academic sources highest
  if (url.includes('.gov') || url.includes('.edu')) {
    reliability = 0.95;
  }
  // Major news outlets
  else if (CREDIBLE_DOMAINS.some(domain => url.includes(domain))) {
    reliability = 0.85;
  }
  // Wikipedia
  else if (url.includes('wikipedia.org')) {
    reliability = 0.8;
  }
  // Suspicious domains
  else if (SUSPICIOUS_DOMAINS.some(domain => url.includes(domain))) {
    reliability = 0.3;
  }

  // Adjust based on content quality indicators
  if (content.match(/source:|according to|study|research|data shows/i)) {
    reliability += 0.05;
  }
  if (content.match(/unconfirmed|alleged|rumor|claim/i)) {
    reliability -= 0.1;
  }

  return Math.max(0, Math.min(1, reliability));
}

function analyzeAgreement(claim: string, sourceContent: string): boolean {
  const claimWords = claim.toLowerCase().split(/\W+/).filter(w => w.length > 4);
  const contentWords = sourceContent.toLowerCase().split(/\W+/);
  
  const matchCount = claimWords.filter(word => contentWords.includes(word)).length;
  const matchRatio = matchCount / Math.max(claimWords.length, 1);
  
  // Check for contradiction indicators
  const hasContradiction = sourceContent.match(/false|incorrect|debunked|not true|myth|hoax/i);
  
  if (hasContradiction) {
    return false;
  }
  
  return matchRatio > 0.3;
}

async function searchWeb(query: string): Promise<Array<{ title: string; url: string; content: string }>> {
  try {
    // Make a request to search API endpoint
    const response = await fetch(`https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`);
    
    if (!response.ok) {
      console.error('Search API error:', response.statusText);
      return [];
    }

    const data = await response.json();
    const results: Array<{ title: string; url: string; content: string }> = [];

    // Parse DuckDuckGo results
    if (data.RelatedTopics && Array.isArray(data.RelatedTopics)) {
      for (const topic of data.RelatedTopics.slice(0, 5)) {
        if (topic.FirstURL && topic.Text) {
          results.push({
            title: topic.Text.split(' - ')[0] || topic.Text.substring(0, 100),
            url: topic.FirstURL,
            content: topic.Text,
          });
        }
      }
    }

    // Also check Abstract
    if (data.Abstract && data.AbstractURL) {
      results.unshift({
        title: data.Heading || 'Main Result',
        url: data.AbstractURL,
        content: data.Abstract,
      });
    }

    return results;
  } catch (error) {
    console.error('Web search error:', error);
    return [];
  }
}

function countPatternMatches(text: string, patterns: RegExp[]): number {
  return patterns.reduce((count, pattern) => {
    const matches = text.match(pattern);
    return count + (matches ? matches.length : 0);
  }, 0);
}

function analyzeLanguagePatterns(text: string): {
  clickbaitScore: number;
  emotionalScore: number;
  biasScore: number;
  vagueAttributionScore: number;
} {
  const wordCount = text.split(/\s+/).length;
  const normalizer = Math.max(wordCount / 100, 1);

  const clickbaitMatches = countPatternMatches(text, CLICKBAIT_PATTERNS);
  const emotionalMatches = countPatternMatches(text, EMOTIONAL_TRIGGERS);
  const biasMatches = countPatternMatches(text, BIAS_INDICATORS);
  const vagueMatches = countPatternMatches(text, VAGUE_ATTRIBUTION);

  return {
    clickbaitScore: Math.min(clickbaitMatches / normalizer * 0.3, 1),
    emotionalScore: Math.min(emotionalMatches / normalizer * 0.2, 1),
    biasScore: Math.min(biasMatches / normalizer * 0.25, 1),
    vagueAttributionScore: Math.min(vagueMatches / normalizer * 0.25, 1),
  };
}

function analyzeSentenceStructure(text: string): {
  allCapsRatio: number;
  exclamationRatio: number;
  questionRatio: number;
  avgSentenceLength: number;
} {
  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const words = text.split(/\s+/);
  
  const allCapsWords = words.filter(w => w.length > 2 && w === w.toUpperCase()).length;
  const exclamations = (text.match(/!/g) || []).length;
  const questions = (text.match(/\?/g) || []).length;
  
  return {
    allCapsRatio: allCapsWords / Math.max(words.length, 1),
    exclamationRatio: exclamations / Math.max(sentences.length, 1),
    questionRatio: questions / Math.max(sentences.length, 1),
    avgSentenceLength: words.length / Math.max(sentences.length, 1),
  };
}

function extractUrls(text: string): string[] {
  const urlPattern = /https?:\/\/[^\s<>"{}|\\^`[\]]+/gi;
  return text.match(urlPattern) || [];
}

function analyzeSourceCredibility(text: string, urls: string[]): {
  score: number;
  factors: string[];
} {
  const factors: string[] = [];
  let score = 0.5;

  if (urls.length === 0) {
    factors.push('No source URLs provided');
    score -= 0.1;
  }

  for (const url of urls) {
    const isCredible = CREDIBLE_DOMAINS.some(domain => url.includes(domain));
    const isSuspicious = SUSPICIOUS_DOMAINS.some(domain => url.includes(domain));
    
    if (isCredible) {
      factors.push(`Credible source detected: ${new URL(url).hostname}`);
      score += 0.15;
    } else if (isSuspicious) {
      factors.push(`Potentially unreliable source: ${new URL(url).hostname}`);
      score -= 0.1;
    }
  }

  const hasSpecificAttribution = /according to [A-Z][a-z]+ [A-Z][a-z]+|Dr\.|Prof\.|Minister|President|CEO/i.test(text);
  if (hasSpecificAttribution) {
    factors.push('Contains specific attribution to named individuals');
    score += 0.1;
  }

  const hasVagueAttribution = VAGUE_ATTRIBUTION.some(p => p.test(text));
  if (hasVagueAttribution) {
    factors.push('Contains vague or unverifiable attributions');
    score -= 0.1;
  }

  const hasStatistics = /\d+%|\d+ percent|\d+\s*(million|billion|thousand)/i.test(text);
  if (hasStatistics) {
    factors.push('Contains statistical claims that should be verified');
  }

  return {
    score: Math.max(0, Math.min(1, score)),
    factors,
  };
}

function generateEvidence(text: string, languageAnalysis: ReturnType<typeof analyzeLanguagePatterns>): EvidenceItem[] {
  const evidence: EvidenceItem[] = [];
  
  if (languageAnalysis.clickbaitScore > 0.3) {
    evidence.push({
      type: 'claim',
      title: 'Clickbait Language Detected',
      description: 'The content uses sensationalist language patterns commonly found in misleading articles',
      reliability: 0.85,
    });
  }

  if (languageAnalysis.emotionalScore > 0.3) {
    evidence.push({
      type: 'claim',
      title: 'Emotional Manipulation Indicators',
      description: 'High frequency of emotionally charged language suggests manipulation tactics',
      reliability: 0.8,
    });
  }

  if (languageAnalysis.biasScore > 0.3) {
    evidence.push({
      type: 'claim',
      title: 'Bias Indicators Present',
      description: 'Language contains absolute statements and generalizations that indicate bias',
      reliability: 0.75,
    });
  }

  if (languageAnalysis.vagueAttributionScore > 0.2) {
    evidence.push({
      type: 'contradiction',
      title: 'Unverifiable Sources',
      description: 'Claims are attributed to vague sources that cannot be independently verified',
      reliability: 0.7,
    });
  }

  evidence.push({
    type: 'fact',
    title: 'Automated NLP Analysis',
    description: 'Content analyzed using natural language processing for linguistic patterns',
    author: 'VERIQUANT Analysis Engine',
    date: new Date().toISOString().split('T')[0],
    reliability: 0.9,
  });

  return evidence;
}

function determineVerdict(
  languageAnalysis: ReturnType<typeof analyzeLanguagePatterns>,
  structureAnalysis: ReturnType<typeof analyzeSentenceStructure>,
  sourceCredibility: { score: number; factors: string[] }
): { verdict: VerdictType; confidence: number } {
  const languageScore = 1 - (
    languageAnalysis.clickbaitScore * 0.3 +
    languageAnalysis.emotionalScore * 0.25 +
    languageAnalysis.biasScore * 0.25 +
    languageAnalysis.vagueAttributionScore * 0.2
  );

  const structurePenalty = 
    structureAnalysis.allCapsRatio * 0.3 +
    Math.min(structureAnalysis.exclamationRatio, 1) * 0.2;
  
  const structureScore = 1 - structurePenalty;

  const overallScore = (
    languageScore * 0.4 +
    structureScore * 0.2 +
    sourceCredibility.score * 0.4
  );

  let verdict: VerdictType;
  let confidence: number;

  if (overallScore >= 0.75) {
    verdict = 'verified';
    confidence = 0.6 + (overallScore - 0.75) * 1.6;
  } else if (overallScore >= 0.55) {
    verdict = 'partially_true';
    confidence = 0.55 + (overallScore - 0.55) * 1.5;
  } else if (overallScore >= 0.4) {
    verdict = 'misleading';
    confidence = 0.6 + (0.55 - overallScore) * 2;
  } else {
    verdict = 'fake';
    confidence = 0.7 + (0.4 - overallScore) * 0.75;
  }

  confidence = Math.max(0.5, Math.min(0.95, confidence));

  return { verdict, confidence };
}

function generateKeyFindings(
  languageAnalysis: ReturnType<typeof analyzeLanguagePatterns>,
  structureAnalysis: ReturnType<typeof analyzeSentenceStructure>,
  sourceCredibility: { score: number; factors: string[] },
  verdict: VerdictType
): string[] {
  const findings: string[] = [];

  if (languageAnalysis.clickbaitScore > 0.2) {
    findings.push('Content exhibits clickbait characteristics with sensationalist language');
  }

  if (languageAnalysis.emotionalScore > 0.2) {
    findings.push('High emotional language density suggests potential manipulation');
  }

  if (languageAnalysis.biasScore > 0.2) {
    findings.push('Language patterns indicate potential bias or one-sided reporting');
  }

  if (languageAnalysis.vagueAttributionScore > 0.15) {
    findings.push('Sources and claims lack specific, verifiable attribution');
  }

  if (structureAnalysis.allCapsRatio > 0.05) {
    findings.push('Excessive use of capital letters indicates unprofessional writing');
  }

  if (structureAnalysis.exclamationRatio > 0.3) {
    findings.push('High frequency of exclamation marks suggests sensationalism');
  }

  sourceCredibility.factors.forEach(factor => {
    if (!factor.includes('Contains statistical')) {
      findings.push(factor);
    }
  });

  if (findings.length === 0) {
    findings.push('Content appears to follow standard journalistic conventions');
    findings.push('No major red flags detected in linguistic analysis');
  }

  return findings.slice(0, 6);
}

function generateRecommendation(verdict: VerdictType, confidence: number): string {
  const recommendations: Record<VerdictType, string> = {
    verified: `This content appears credible with ${Math.round(confidence * 100)}% confidence. While our analysis found no major red flags, we recommend cross-referencing with additional trusted sources for complete verification.`,
    
    partially_true: `This content contains a mix of verifiable and questionable elements. Some claims appear accurate while others lack sufficient evidence. We recommend fact-checking specific claims through trusted news sources like Reuters, AP, or official government portals.`,
    
    misleading: `Significant concerns identified with this content. While it may contain some factual elements, the presentation appears designed to mislead readers through emotional manipulation, bias, or selective information. Exercise caution and verify claims through multiple independent sources.`,
    
    fake: `High probability of misinformation detected. This content exhibits multiple characteristics associated with fake news including unverifiable claims, manipulative language, and lack of credible sources. Do not share this content without thorough independent verification.`,
    
    unverified: `Insufficient evidence available to confirm or dispute the claims made. The content lacks verifiable sources and attribution. We recommend waiting for additional reporting from established news organizations before forming conclusions.`,
  };

  return recommendations[verdict];
}

export async function analyzeText(text: string): Promise<AnalysisResult> {
  const urls = extractUrls(text);
  const languageAnalysis = analyzeLanguagePatterns(text);
  const structureAnalysis = analyzeSentenceStructure(text);
  const sourceCredibility = analyzeSourceCredibility(text, urls);
  
  // Perform web-based verification
  const webVerification = await verifyWithWebSearch(text);
  
  // Adjust verdict based on web verification
  let { verdict, confidence } = determineVerdict(
    languageAnalysis,
    structureAnalysis,
    sourceCredibility
  );

  // Override with web verification if insufficient evidence
  if (webVerification.insufficientEvidence) {
    verdict = 'unverified';
    confidence = Math.min(confidence, webVerification.confidence);
  } else if (webVerification.confidence < 0.3) {
    verdict = webVerification.sources.filter(s => !s.agreesWithClaim).length > webVerification.sources.length / 2 ? 'fake' : 'unverified';
    confidence = webVerification.confidence;
  } else {
    // Blend NLP analysis with web verification
    confidence = (confidence + webVerification.confidence) / 2;
  }

  const keyFindings = generateKeyFindings(
    languageAnalysis,
    structureAnalysis,
    sourceCredibility,
    verdict
  );

  // Add web verification findings
  if (webVerification.sources.length > 0) {
    keyFindings.unshift(`Cross-verified with ${webVerification.sources.length} independent sources`);
  }

  const recommendation = generateRecommendation(verdict, confidence);
  const evidence = generateEvidence(text, languageAnalysis);

  // Add web sources to evidence
  webVerification.sources.forEach(source => {
    evidence.push({
      type: 'source',
      title: source.title,
      description: source.summary,
      url: source.url,
      reliability: source.reliability,
    });
  });

  const getEmotionalTone = (score: number): string => {
    if (score < 0.15) return 'Neutral';
    if (score < 0.3) return 'Mildly Emotional';
    if (score < 0.5) return 'Moderately Emotional';
    return 'Highly Emotional';
  };

  const getBiasLevel = (score: number): string => {
    if (score < 0.15) return 'Low';
    if (score < 0.3) return 'Moderate';
    if (score < 0.5) return 'High';
    return 'Very High';
  };

  const getExaggerationLevel = (clickbait: number, exclamation: number): string => {
    const combined = clickbait * 0.7 + Math.min(exclamation, 0.5) * 0.3;
    if (combined < 0.15) return 'Minimal';
    if (combined < 0.3) return 'Moderate';
    if (combined < 0.5) return 'Significant';
    return 'Extreme';
  };

  return {
    verdict,
    confidence: Math.round(confidence * 100) / 100,
    keyFindings,
    recommendation,
    linguisticAnalysis: {
      emotionalTone: getEmotionalTone(languageAnalysis.emotionalScore),
      biasLevel: getBiasLevel(languageAnalysis.biasScore),
      clickbaitScore: Math.round(languageAnalysis.clickbaitScore * 100),
      exaggerationLevel: getExaggerationLevel(
        languageAnalysis.clickbaitScore,
        structureAnalysis.exclamationRatio
      ),
    },
    sourceCredibility: {
      score: Math.round(sourceCredibility.score * 100),
      factors: sourceCredibility.factors,
    },
    evidence,
    verificationSources: webVerification.sources,
    detectedIssues: webVerification.detectedIssues,
  };
}

export function mapVerdictToLegacy(verdict: VerdictType): string {
  const mapping: Record<VerdictType, string> = {
    verified: 'verified',
    fake: 'disputed',
    misleading: 'disputed',
    partially_true: 'mixed',
    unverified: 'unverified',
  };
  return mapping[verdict];
}
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { analyses } from '@/db/schema';
import * as jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

const VERDICTS = ['verified', 'disputed', 'unverified', 'mixed'];

function extractUserId(request: NextRequest): number | null {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: number };
    return decoded.userId;
  } catch (error) {
    return null;
  }
}

function isValidUrl(urlString: string): boolean {
  try {
    const url = new URL(urlString);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function extractDomain(urlString: string): string {
  try {
    const url = new URL(urlString);
    return url.hostname;
  } catch {
    return 'unknown';
  }
}

function generateMockAnalysis(url: string) {
  const domain = extractDomain(url);
  const verdict = VERDICTS[Math.floor(Math.random() * VERDICTS.length)];
  const confidence = Math.random() * 0.35 + 0.6;

  const keyFindingsOptions = [
    "Source credibility checked",
    "Content verified against fact databases",
    "No misinformation detected",
    "Domain reputation analyzed",
    "Content authenticity verified",
    "Cross-referenced with reliable sources"
  ];

  const keyFindings = keyFindingsOptions
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  let recommendation = '';
  switch (verdict) {
    case 'verified':
      recommendation = 'This content appears to be reliable and verified. Safe to trust the information provided.';
      break;
    case 'disputed':
      recommendation = 'Some claims in this content are disputed. Verify with additional sources before sharing.';
      break;
    case 'unverified':
      recommendation = 'Unable to verify the claims made. Exercise caution and seek additional sources.';
      break;
    case 'mixed':
      recommendation = 'Content contains both verified and unverified claims. Review carefully and cross-check facts.';
      break;
  }

  return {
    title: `URL Analysis: ${domain}`,
    verdict,
    confidence: parseFloat(confidence.toFixed(2)),
    content: `Analysis of content from ${url}`,
    keyFindings,
    recommendation,
    metadata: {
      analyzedAt: new Date().toISOString(),
      method: 'url_analysis',
      domain
    }
  };
}

export async function POST(request: NextRequest) {
  try {
    const userId = extractUserId(request);

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: 'Invalid JSON in request body', code: 'INVALID_JSON' },
        { status: 400 }
      );
    }

    const { url } = body;

    if (!url) {
      return NextResponse.json(
        { error: 'URL is required', code: 'MISSING_URL' },
        { status: 400 }
      );
    }

    if (typeof url !== 'string' || !isValidUrl(url)) {
      return NextResponse.json(
        { error: 'Invalid URL format', code: 'INVALID_URL' },
        { status: 400 }
      );
    }

    const mockAnalysis = generateMockAnalysis(url);

    const timestamp = new Date().toISOString();

    const newAnalysis = await db.insert(analyses)
      .values({
        userId,
        type: 'url',
        inputContent: url,
        title: mockAnalysis.title,
        verdict: mockAnalysis.verdict,
        confidence: mockAnalysis.confidence,
        content: mockAnalysis.content,
        keyFindings: mockAnalysis.keyFindings,
        recommendation: mockAnalysis.recommendation,
        metadata: mockAnalysis.metadata,
        status: 'pending',
        createdAt: timestamp,
        updatedAt: timestamp
      })
      .returning();

    return NextResponse.json(newAnalysis[0], { status: 201 });

  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json(
      { 
        error: 'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error'),
        code: 'SERVER_ERROR'
      },
      { status: 500 }
    );
  }
}
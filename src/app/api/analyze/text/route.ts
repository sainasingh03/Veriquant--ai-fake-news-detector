import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { analyses } from '@/db/schema';
import * as jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

interface JWTPayload {
  userId: number;
  email: string;
  [key: string]: any;
}

function generateMockAnalysis(text: string) {
  const verdicts = ['verified', 'disputed', 'unverified', 'mixed'];
  const verdict = verdicts[Math.floor(Math.random() * verdicts.length)];
  const confidence = Math.random() * 0.35 + 0.6; // Random between 0.6 and 0.95

  const findingsCount = Math.floor(Math.random() * 3) + 2; // 2-4 findings
  const keyFindings = Array.from({ length: findingsCount }, (_, i) => 
    `Finding ${i + 1}: Analysis point regarding the provided text content`
  );

  const recommendations: Record<string, string> = {
    verified: 'The content appears to be factually accurate based on available evidence. Consider cross-referencing with primary sources for complete verification.',
    disputed: 'Significant concerns identified with the accuracy of this content. Multiple conflicting sources found. Further investigation recommended.',
    unverified: 'Insufficient evidence available to confirm or dispute the claims made. Additional fact-checking from reliable sources is recommended.',
    mixed: 'The content contains both accurate and questionable elements. Some claims are verified while others require further substantiation.'
  };

  return {
    verdict,
    confidence: Math.round(confidence * 100) / 100,
    keyFindings,
    recommendation: recommendations[verdict]
  };
}

function extractUserId(request: NextRequest): number | null {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return null;
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      return null;
    }

    const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload;
    return decoded.userId || null;
  } catch (error) {
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = extractUserId(request);
    
    const body = await request.json();
    const { text } = body;

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return NextResponse.json(
        { 
          error: 'Text content is required',
          code: 'MISSING_TEXT'
        },
        { status: 400 }
      );
    }

    const trimmedText = text.trim();
    const title = trimmedText.length > 60 
      ? trimmedText.substring(0, 60) + '...' 
      : trimmedText || 'Text Analysis';

    const mockAnalysis = generateMockAnalysis(trimmedText);
    const timestamp = new Date().toISOString();

    const newAnalysis = await db.insert(analyses)
      .values({
        userId: userId,
        type: 'text',
        inputContent: trimmedText,
        title: title,
        verdict: mockAnalysis.verdict,
        confidence: mockAnalysis.confidence,
        content: trimmedText,
        keyFindings: mockAnalysis.keyFindings,
        recommendation: mockAnalysis.recommendation,
        metadata: {
          analyzedAt: timestamp,
          method: 'text_analysis',
          contentLength: trimmedText.length
        },
        status: 'pending',
        adminNotes: null,
        createdAt: timestamp,
        updatedAt: timestamp
      })
      .returning();

    return NextResponse.json(newAnalysis[0], { status: 201 });

  } catch (error) {
    console.error('POST /api/analyses error:', error);
    
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { 
          error: 'Invalid JSON in request body',
          code: 'INVALID_JSON'
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { 
        error: 'Internal server error: ' + (error as Error).message,
        code: 'SERVER_ERROR'
      },
      { status: 500 }
    );
  }
}
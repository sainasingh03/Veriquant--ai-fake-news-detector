import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { analyses, evidence as evidenceTable } from '@/db/schema';
import jwt from 'jsonwebtoken';
import { analyzeText, mapVerdictToLegacy } from '@/lib/analyzer';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

interface JWTPayload {
  userId: number;
  email: string;
  [key: string]: any;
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

    const analysisResult = await analyzeText(trimmedText);
    const timestamp = new Date().toISOString();

    const newAnalysis = await db.insert(analyses)
      .values({
        userId: userId,
        type: 'text',
        inputContent: trimmedText,
        title: title,
        verdict: mapVerdictToLegacy(analysisResult.verdict),
        confidence: analysisResult.confidence,
        content: trimmedText,
        keyFindings: analysisResult.keyFindings,
        recommendation: analysisResult.recommendation,
        metadata: {
          analyzedAt: timestamp,
          method: 'nlp_analysis',
          contentLength: trimmedText.length,
          linguisticAnalysis: analysisResult.linguisticAnalysis,
          sourceCredibility: analysisResult.sourceCredibility,
          verdictType: analysisResult.verdict,
          verificationSources: analysisResult.verificationSources || [],
          detectedIssues: analysisResult.detectedIssues || [],
        },
        status: 'completed',
        adminNotes: null,
        createdAt: timestamp,
        updatedAt: timestamp
      })
      .returning();

    const analysisId = newAnalysis[0].id;

    if (analysisResult.evidence.length > 0) {
      await db.insert(evidenceTable)
        .values(
          analysisResult.evidence.map(ev => ({
            analysisId,
            type: ev.type,
            title: ev.title,
            description: ev.description,
            url: ev.url || null,
            author: ev.author || null,
            date: ev.date || null,
            reliability: ev.reliability,
            createdAt: timestamp,
          }))
        );
    }

    return NextResponse.json({
      ...newAnalysis[0],
      evidence: analysisResult.evidence,
      linguisticAnalysis: analysisResult.linguisticAnalysis,
      sourceCredibility: analysisResult.sourceCredibility,
    }, { status: 201 });

  } catch (error) {
    console.error('POST /api/analyze/text error:', error);
    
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
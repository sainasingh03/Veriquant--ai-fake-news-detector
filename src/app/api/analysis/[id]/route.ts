import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { analyses, evidence } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Validate ID parameter
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        { error: 'Valid ID is required', code: 'INVALID_ID' },
        { status: 400 }
      );
    }

    const analysisId = parseInt(id);

    // Query analysis
    const analysisResult = await db
      .select()
      .from(analyses)
      .where(eq(analyses.id, analysisId))
      .limit(1);

    // Check if analysis exists
    if (analysisResult.length === 0) {
      return NextResponse.json(
        { error: 'Analysis not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    const analysis = analysisResult[0];

    // Query evidence for this analysis
    const evidenceList = await db
      .select()
      .from(evidence)
      .where(eq(evidence.analysisId, analysisId));

    // Combine analysis with evidence
    const response = {
      ...analysis,
      evidence: evidenceList,
    };

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error('GET analysis by ID error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error: ' + (error instanceof Error ? error.message : 'Unknown error'),
        code: 'SERVER_ERROR',
      },
      { status: 500 }
    );
  }
}
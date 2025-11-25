import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { analyses, evidence } from '@/db/schema';
import { eq, and } from 'drizzle-orm';
import { getCurrentUser } from '@/lib/auth';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Authentication check
    const user = await getCurrentUser(request);
    if (!user) {
      return NextResponse.json(
        { error: 'Authentication required', code: 'UNAUTHORIZED' },
        { status: 401 }
      );
    }

    const { id } = params;

    // Validate ID parameter
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        { error: 'Valid ID is required', code: 'INVALID_ID' },
        { status: 400 }
      );
    }

    const analysisId = parseInt(id);

    // Query analysis with user scope
    const analysisResult = await db
      .select()
      .from(analyses)
      .where(and(eq(analyses.id, analysisId), eq(analyses.userId, user.id)))
      .limit(1);

    // Check if analysis exists and belongs to user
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
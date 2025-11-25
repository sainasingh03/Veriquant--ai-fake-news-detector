import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { users, analyses, evidence } from '@/db/schema';
import { eq } from 'drizzle-orm';
import * as jwt from 'jsonwebtoken';

export async function GET(request: NextRequest) {
  try {
    // Extract JWT token from Authorization header
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'No token provided', code: 'NO_TOKEN' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    
    // Verify JWT token
    let decoded: any;
    try {
      const jwtSecret = process.env.JWT_SECRET;
      if (!jwtSecret) {
        throw new Error('JWT_SECRET not configured');
      }
      decoded = jwt.verify(token, jwtSecret);
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid or expired token', code: 'INVALID_TOKEN' },
        { status: 401 }
      );
    }

    const userId = decoded.userId || decoded.id;
    if (!userId) {
      return NextResponse.json(
        { error: 'Invalid or expired token', code: 'INVALID_TOKEN' },
        { status: 401 }
      );
    }

    // Query user data (exclude password)
    const userResult = await db
      .select({
        id: users.id,
        email: users.email,
        name: users.name,
        role: users.role,
        createdAt: users.createdAt,
        updatedAt: users.updatedAt,
      })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (userResult.length === 0) {
      return NextResponse.json(
        { error: 'User not found', code: 'USER_NOT_FOUND' },
        { status: 404 }
      );
    }

    const userData = userResult[0];

    // Query all analyses for the user
    const userAnalyses = await db
      .select()
      .from(analyses)
      .where(eq(analyses.userId, userId));

    // For each analysis, query related evidence
    const analysesWithEvidence = await Promise.all(
      userAnalyses.map(async (analysis) => {
        const relatedEvidence = await db
          .select()
          .from(evidence)
          .where(eq(evidence.analysisId, analysis.id));

        return {
          ...analysis,
          evidence: relatedEvidence,
        };
      })
    );

    // Build complete data export object
    const dataExport = {
      user: userData,
      analyses: analysesWithEvidence,
      exportDate: new Date().toISOString(),
      totalAnalyses: analysesWithEvidence.length,
    };

    return NextResponse.json(dataExport, { status: 200 });
  } catch (error: any) {
    console.error('GET error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error: ' + error.message,
        code: 'SERVER_ERROR',
      },
      { status: 500 }
    );
  }
}
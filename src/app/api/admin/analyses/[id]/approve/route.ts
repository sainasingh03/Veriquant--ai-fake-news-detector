import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { analyses, users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import * as jwt from 'jsonwebtoken';

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    // Extract and verify JWT token
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'No token provided', code: 'NO_TOKEN' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      console.error('JWT_SECRET not configured');
      return NextResponse.json(
        { error: 'Internal server error: Authentication not configured', code: 'SERVER_ERROR' },
        { status: 500 }
      );
    }

    let decoded: any;
    try {
      decoded = jwt.verify(token, jwtSecret);
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid or expired token', code: 'INVALID_TOKEN' },
        { status: 401 }
      );
    }

    // Verify user exists and get role
    const [user] = await db.select()
      .from(users)
      .where(eq(users.id, decoded.userId))
      .limit(1);

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid or expired token', code: 'INVALID_TOKEN' },
        { status: 401 }
      );
    }

    // Check admin role
    if (user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Admin access required', code: 'FORBIDDEN' },
        { status: 403 }
      );
    }

    // Validate ID parameter
    const { id } = params;
    if (!id || isNaN(parseInt(id))) {
      return NextResponse.json(
        { error: 'Valid ID is required', code: 'INVALID_ID' },
        { status: 400 }
      );
    }

    // Parse request body
    const body = await request.json();
    const { adminNotes } = body;

    // Check if analysis exists
    const [existingAnalysis] = await db.select()
      .from(analyses)
      .where(eq(analyses.id, parseInt(id)))
      .limit(1);

    if (!existingAnalysis) {
      return NextResponse.json(
        { error: 'Analysis not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    // Update analysis to approved status
    const updated = await db.update(analyses)
      .set({
        status: 'approved',
        adminNotes: adminNotes || null,
        updatedAt: new Date().toISOString()
      })
      .where(eq(analyses.id, parseInt(id)))
      .returning();

    if (updated.length === 0) {
      return NextResponse.json(
        { error: 'Analysis not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    return NextResponse.json(updated[0], { status: 200 });

  } catch (error: any) {
    console.error('PUT /api/admin/analyses/[id]/approve error:', error);
    return NextResponse.json(
      { error: 'Internal server error: ' + error.message, code: 'SERVER_ERROR' },
      { status: 500 }
    );
  }
}
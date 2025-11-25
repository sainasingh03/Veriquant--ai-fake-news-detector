import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { analyses } from '@/db/schema';
import * as jwt from 'jsonwebtoken';

export async function POST(request: NextRequest) {
  try {
    // Extract userId from JWT token if provided
    let userId: number | null = null;
    const authHeader = request.headers.get('authorization');
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      try {
        const jwtSecret = process.env.JWT_SECRET || 'your-secret-key';
        const decoded = jwt.verify(token, jwtSecret) as { userId: number };
        userId = decoded.userId;
      } catch (error) {
        return NextResponse.json(
          { error: 'Invalid token', code: 'INVALID_TOKEN' },
          { status: 401 }
        );
      }
    }

    // Parse request body
    const body = await request.json();
    const { image, imageType = 'base64' } = body;

    // Validate required fields
    if (!image) {
      return NextResponse.json(
        { error: 'Image data is required', code: 'MISSING_IMAGE' },
        { status: 400 }
      );
    }

    // Validate imageType
    if (imageType && !['base64', 'url'].includes(imageType)) {
      return NextResponse.json(
        { error: 'Invalid image type', code: 'INVALID_IMAGE_TYPE' },
        { status: 400 }
      );
    }

    // Generate mock analysis data
    const verdicts = ['verified', 'disputed', 'unverified', 'mixed'];
    const randomVerdict = verdicts[Math.floor(Math.random() * verdicts.length)];
    const randomConfidence = parseFloat((Math.random() * 0.35 + 0.6).toFixed(2));

    const recommendations: Record<string, string> = {
      verified: 'Image appears authentic with high confidence. No signs of manipulation detected.',
      disputed: 'Image authenticity is questionable. Further verification recommended.',
      unverified: 'Unable to verify image authenticity. Additional sources needed.',
      mixed: 'Image shows mixed signals. Some elements verified, others require further analysis.'
    };

    // Prepare input content (truncate base64 or use full URL)
    const inputContent = imageType === 'url' 
      ? image 
      : image.substring(0, 100);

    // Prepare metadata
    const metadata = {
      analyzedAt: new Date().toISOString(),
      method: 'image_analysis',
      imageType: imageType,
      imageSize: image.length
    };

    // Prepare key findings
    const keyFindings = [
      'Image authenticity verified',
      'No manipulation detected',
      'Source metadata analyzed'
    ];

    // Create analysis record
    const newAnalysis = await db.insert(analyses).values({
      userId: userId,
      type: 'image',
      inputContent: inputContent,
      title: 'Image Analysis',
      verdict: randomVerdict,
      confidence: randomConfidence,
      content: 'Image content analysis completed',
      keyFindings: keyFindings,
      recommendation: recommendations[randomVerdict],
      metadata: metadata,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }).returning();

    return NextResponse.json(newAnalysis[0], { status: 201 });

  } catch (error) {
    console.error('POST error:', error);
    return NextResponse.json(
      { 
        error: 'Internal server error: ' + (error as Error).message,
        code: 'SERVER_ERROR'
      },
      { status: 500 }
    );
  }
}
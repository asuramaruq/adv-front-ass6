import { NextRequest, NextResponse } from 'next/server';

// This would connect to the same data store as /api/projects
// For demo purposes, we'll return appropriate responses

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/projects/[id]
 * Returns a specific project by ID
 */
export async function GET(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  
  // In production, fetch from database
  return NextResponse.json({
    message: `Project ${id} endpoint`,
    id,
  });
}

/**
 * DELETE /api/projects/[id]
 * Deletes a project by ID
 */
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  
  // In production, delete from database
  return NextResponse.json({
    message: `Project ${id} deleted`,
    id,
  });
}

/**
 * PATCH /api/projects/[id]
 * Updates a project (name, etc.)
 */
export async function PATCH(request: NextRequest, { params }: RouteParams) {
  const { id } = await params;
  
  try {
    const body = await request.json();
    
    // In production, update in database
    return NextResponse.json({
      message: `Project ${id} updated`,
      id,
      ...body,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}

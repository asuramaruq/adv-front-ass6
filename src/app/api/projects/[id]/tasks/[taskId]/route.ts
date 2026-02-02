import { NextRequest, NextResponse } from 'next/server';

interface RouteParams {
  params: Promise<{ id: string; taskId: string }>;
}

/**
 * DELETE /api/projects/[id]/tasks/[taskId]
 * Deletes a task from a project
 */
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const { id: projectId, taskId } = await params;
  
  // In production, delete from database
  return NextResponse.json({
    message: `Task ${taskId} deleted from project ${projectId}`,
    projectId,
    taskId,
  });
}

/**
 * PATCH /api/projects/[id]/tasks/[taskId]
 * Updates a task (title, description)
 */
export async function PATCH(request: NextRequest, { params }: RouteParams) {
  const { id: projectId, taskId } = await params;
  
  try {
    const body = await request.json();
    
    // In production, update in database
    return NextResponse.json({
      projectId,
      taskId,
      ...body,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}

/**
 * POST /api/projects/[id]/tasks/[taskId]
 * Moves a task to another project
 * Body: { toProjectId: string }
 */
export async function POST(request: NextRequest, { params }: RouteParams) {
  const { id: fromProjectId, taskId } = await params;
  
  try {
    const body = await request.json();
    const { toProjectId } = body;

    if (!toProjectId) {
      return NextResponse.json(
        { error: 'Target project ID is required' },
        { status: 400 }
      );
    }

    // In production, move in database
    return NextResponse.json({
      message: `Task ${taskId} moved from ${fromProjectId} to ${toProjectId}`,
      taskId,
      fromProjectId,
      toProjectId,
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}

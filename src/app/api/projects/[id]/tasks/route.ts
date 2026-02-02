import { NextRequest, NextResponse } from 'next/server';

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * POST /api/projects/[id]/tasks
 * Creates a new task in a project
 * Body: { title: string, description?: string }
 */
export async function POST(request: NextRequest, { params }: RouteParams) {
  const { id: projectId } = await params;
  
  try {
    const body = await request.json();
    const { title, description = '' } = body;

    if (!title || typeof title !== 'string') {
      return NextResponse.json(
        { error: 'Task title is required' },
        { status: 400 }
      );
    }

    const newTask = {
      id: `t${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
    };

    // In production, add to database
    return NextResponse.json({
      projectId,
      task: newTask,
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}

/**
 * GET /api/projects/[id]/tasks
 * Returns all tasks for a project
 */
export async function GET(request: NextRequest, { params }: RouteParams) {
  const { id: projectId } = await params;
  
  // In production, fetch from database
  return NextResponse.json({
    projectId,
    tasks: [],
  });
}

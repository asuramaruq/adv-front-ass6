import { NextRequest, NextResponse } from 'next/server';
import type { ProjectState } from '@/types/project';

// In-memory storage for demo purposes
// In production, you would use a database
let projectsState: ProjectState = {
  projects: [
    {
      id: 'p1',
      name: 'To Do',
      tasks: [
        { id: 't1', title: 'Learn React Context', description: 'Study Context API' },
        { id: 't2', title: 'Build Project Board', description: 'Complete the assignment' },
      ],
    },
    {
      id: 'p2',
      name: 'In Progress',
      tasks: [
        { id: 't3', title: 'Setup Project', description: 'Initialize React app' },
      ],
    },
    {
      id: 'p3',
      name: 'Done',
      tasks: [],
    },
  ],
  isHydrated: true,
};

/**
 * GET /api/projects
 * Returns all projects with their tasks
 */
export async function GET() {
  return NextResponse.json(projectsState);
}

/**
 * POST /api/projects
 * Creates a new project
 * Body: { name: string }
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name } = body;

    if (!name || typeof name !== 'string') {
      return NextResponse.json(
        { error: 'Project name is required' },
        { status: 400 }
      );
    }

    const newProject = {
      id: `p${Date.now()}`,
      name: name.trim(),
      tasks: [],
    };

    projectsState = {
      ...projectsState,
      projects: [...projectsState.projects, newProject],
    };

    return NextResponse.json(newProject, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}

/**
 * PUT /api/projects
 * Updates the entire project state (for syncing from client)
 * Body: ProjectState
 */
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    
    if (!body.projects || !Array.isArray(body.projects)) {
      return NextResponse.json(
        { error: 'Invalid project state' },
        { status: 400 }
      );
    }

    projectsState = {
      ...body,
      isHydrated: true,
    };

    return NextResponse.json(projectsState);
  } catch (error) {
    return NextResponse.json(
      { error: 'Invalid request body' },
      { status: 400 }
    );
  }
}

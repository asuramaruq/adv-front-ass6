'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import type { Project } from '@/types/project';
import Task from './Task';
import styles from './Column.module.css';

interface ColumnProps {
  project: Project;
  onAddTask: (projectId: string, title: string, description: string) => boolean;
  onDeleteTask: (projectId: string, taskId: string) => void;
  onMoveTask: (taskId: string, fromProjectId: string, toProjectId: string) => boolean;
  onDeleteProject: (projectId: string) => void;
  availableProjects: Project[];
}

/**
 * Column component - Represents a project column containing tasks.
 * Uses the custom hook indirectly through props passed from Board.
 */
export default function Column({
  project,
  onAddTask,
  onDeleteTask,
  onMoveTask,
  onDeleteProject,
  availableProjects,
}: ColumnProps) {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');
  const [isAddingTask, setIsAddingTask] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      onAddTask(project.id, newTaskTitle, newTaskDescription);
      setNewTaskTitle('');
      setNewTaskDescription('');
      setIsAddingTask(false);
    }
  };

  const handleCancel = () => {
    setNewTaskTitle('');
    setNewTaskDescription('');
    setIsAddingTask(false);
  };

  return (
    <article className={styles.column} aria-label={`${project.name} column`}>
      <header className={styles.columnHeader}>
        <h3 className={styles.columnTitle}>
          {project.name}
          <span className={styles.taskCount}>({project.tasks.length})</span>
        </h3>
        <button
          onClick={() => onDeleteProject(project.id)}
          className={styles.columnDeleteBtn}
          aria-label={`Delete ${project.name} column`}
        >
          ×
        </button>
      </header>

      <div className={styles.columnTasks} role="list" aria-label={`Tasks in ${project.name}`}>
        {project.tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            projectId={project.id}
            onDelete={onDeleteTask}
            onMove={onMoveTask}
            availableProjects={availableProjects}
          />
        ))}
      </div>

      {isAddingTask ? (
        <form onSubmit={handleSubmit} className={styles.addTaskForm}>
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setNewTaskTitle(e.target.value)}
            placeholder="Task title"
            className={styles.taskInput}
            autoFocus
            aria-label="Task title"
            required
          />
          <textarea
            value={newTaskDescription}
            onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setNewTaskDescription(e.target.value)}
            placeholder="Description (optional)"
            className={styles.taskTextarea}
            rows={2}
            aria-label="Task description"
          />
          <div className={styles.formButtons}>
            <button type="submit" className="btn-primary">
              Add Task
            </button>
            <button type="button" onClick={handleCancel} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setIsAddingTask(true)}
          className={styles.addTaskBtn}
          aria-label={`Add task to ${project.name}`}
        >
          + Add Task
        </button>
      )}
    </article>
  );
}

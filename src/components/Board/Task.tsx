'use client';

import type { ChangeEvent } from 'react';
import type { Task as TaskType, Project } from '@/types/project';
import styles from './Task.module.css';

interface TaskProps {
  task: TaskType;
  projectId: string;
  onDelete: (projectId: string, taskId: string) => void;
  onMove: (taskId: string, fromProjectId: string, toProjectId: string) => boolean;
  availableProjects: Project[];
}

/**
 * Task component - Presentational component for a single task.
 * Receives all data and handlers via props (dumb component).
 */
export default function Task({
  task,
  projectId,
  onDelete,
  onMove,
  availableProjects,
}: TaskProps) {
  const handleDelete = () => {
    onDelete(projectId, task.id);
  };

  const handleMove = (e: ChangeEvent<HTMLSelectElement>) => {
    const toProjectId = e.target.value;
    if (toProjectId) {
      onMove(task.id, projectId, toProjectId);
      // Reset select after move
      e.target.value = '';
    }
  };

  return (
    <div className={styles.task} role="listitem">
      <div className={styles.taskContent}>
        <h4 className={styles.taskTitle}>{task.title}</h4>
        {task.description && (
          <p className={styles.taskDescription}>{task.description}</p>
        )}
      </div>

      <div className={styles.taskActions}>
        <select
          onChange={handleMove}
          defaultValue=""
          className={styles.taskMoveSelect}
          aria-label={`Move task "${task.title}" to another column`}
        >
          <option value="" disabled>
            Move to...
          </option>
          {availableProjects
            .filter((p) => p.id !== projectId)
            .map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
        </select>

        <button
          onClick={handleDelete}
          className={styles.taskDeleteBtn}
          aria-label={`Delete task "${task.title}"`}
        >
          ×
        </button>
      </div>
    </div>
  );
}

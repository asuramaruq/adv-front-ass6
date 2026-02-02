'use client';

import { useState } from 'react';
import { useProjectManager } from '@/hooks/useProjectManager';
import Column from './Column';
import styles from './Board.module.css';

/**
 * Board component - Main container that uses the custom hook
 * and passes data/handlers to child components.
 * 
 * Uses 'use client' directive as it requires interactivity and state.
 */
export default function Board() {
  const {
    projects,
    isHydrated,
    addTask,
    deleteTask,
    moveTask,
    addProject,
    deleteProject,
    getTotalTaskCount,
  } = useProjectManager();

  const [newColumnName, setNewColumnName] = useState('');
  const [isAddingColumn, setIsAddingColumn] = useState(false);

  const handleAddColumn = (e: React.FormEvent) => {
    e.preventDefault();
    if (newColumnName.trim()) {
      addProject(newColumnName);
      setNewColumnName('');
      setIsAddingColumn(false);
    }
  };

  return (
    <div className={styles.board}>
      <header className={styles.boardHeader}>
        <h1>Project Board</h1>
        <p className={styles.boardStats}>
          {projects.length} columns • {getTotalTaskCount()} tasks
        </p>
      </header>

      <div className={styles.boardColumns}>
        {projects.map((project) => (
          <Column
            key={project.id}
            project={project}
            onAddTask={addTask}
            onDeleteTask={deleteTask}
            onMoveTask={moveTask}
            onDeleteProject={deleteProject}
            availableProjects={projects}
          />
        ))}

        <div className={styles.addColumnContainer}>
          {isAddingColumn ? (
            <form onSubmit={handleAddColumn} className={styles.addColumnForm}>
              <input
                type="text"
                value={newColumnName}
                onChange={(e) => setNewColumnName(e.target.value)}
                placeholder="Column name"
                className={styles.columnInput}
                autoFocus
                aria-label="New column name"
              />
              <div className={styles.formButtons}>
                <button type="submit" className="btn-primary">
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddingColumn(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={() => setIsAddingColumn(true)}
              className={styles.addColumnBtn}
              aria-label="Add new column"
            >
              + Add Column
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

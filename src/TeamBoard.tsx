import React, { useEffect, useState, useCallback } from "react";
import { Task } from "./types";
import { fetchTeamTasks } from "./fetchTeamTasks";

export function TeamBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchTeamTasks();
      setTasks(result.tasks);
      setError(result.error);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      setTasks([]);
      setError(`Unexpected error: ${message}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  if (loading) {
    return (
      <div className="team-board-loading">
        <div className="spinner" />
        <p>Loading tasks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="team-board-error">
        <p className="error-message">{error}</p>
        <button onClick={loadTasks} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="team-board-empty">
        <p>No tasks found for this team.</p>
      </div>
    );
  }

  return (
    <div className="team-board">
      {tasks.map((task) => (
        <div key={task.id} className={`task-card priority-${task.priority}`}>
          <h3 className="task-title">{task.title}</h3>
          <span className={`task-status status-${task.status}`}>
            {task.status}
          </span>
          <p className="task-assignee">{task.assignee}</p>
        </div>
      ))}
    </div>
  );
}

import { FetchTeamTasksResult } from "./types";

export async function fetchTeamTasks(): Promise<FetchTeamTasksResult> {
  try {
    const response = await fetch("/api/team/tasks");

    if (!response.ok) {
      return { tasks: [], error: `Failed to fetch tasks: ${response.statusText}` };
    }

    const tasks = await response.json();
    return { tasks, error: null };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown network error";
    return { tasks: [], error: `Network error: ${message}` };
  }
}

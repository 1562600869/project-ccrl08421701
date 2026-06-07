import { FetchTeamTasksResult } from "./types";

export async function fetchTeamTasks(): Promise<FetchTeamTasksResult> {
  const response = await fetch("/api/team/tasks");

  if (!response.ok) {
    return { tasks: [], error: `Failed to fetch tasks: ${response.statusText}` };
  }

  const tasks = await response.json();
  return { tasks, error: null };
}

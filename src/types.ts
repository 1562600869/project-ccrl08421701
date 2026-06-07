export interface Task {
  id: string;
  title: string;
  assignee: string;
  status: "todo" | "in-progress" | "done";
  priority: "low" | "medium" | "high";
}

export interface FetchTeamTasksResult {
  tasks: Task[];
  error: string | null;
}

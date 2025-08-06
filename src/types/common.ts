



export interface ITask {
     id?: string;
     title?: string;
     description?: string;
     priority?: "high" | "medium" | "low";
     dueDate?: string;
     isCompleted?: boolean;
     assignedTo?: string | null;
}
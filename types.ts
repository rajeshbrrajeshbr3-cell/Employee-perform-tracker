export enum Department {
  ENGINEERING = "Engineering",
  HR = "Human Resources",
  SALES = "Sales",
  MARKETING = "Marketing",
  DESIGN = "Design",
  PRODUCT = "Product"
}

export enum TaskStatus {
  PENDING = "Pending",
  IN_PROGRESS = "In Progress",
  COMPLETED = "Completed",
  REVIEWED = "Reviewed"
}

export enum TaskPriority {
  LOW = "Low",
  MEDIUM = "Medium",
  HIGH = "High"
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: Department;
  email: string;
  joiningDate: string;
  avatarUrl?: string;
}

export interface Task {
  id: string;
  employeeId: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  deadline: string;
  assignedDate: string;
}

export interface PerformanceReview {
  id: string;
  employeeId: string;
  date: string;
  metrics: {
    quality: number;
    timeliness: number;
    attendance: number;
    communication: number;
    innovation: number;
  };
  overallRating: number;
  comments: string;
}

export interface AppState {
  employees: Employee[];
  tasks: Task[];
  reviews: PerformanceReview[];
}
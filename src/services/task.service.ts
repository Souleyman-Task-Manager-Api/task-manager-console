import { Task, TaskStatus, CreateTaskPayload, UpdateTaskPayload, TaskPriority } from '../models/task.model';
import { Validator } from '../utils/validator.utils';
import { DateUtils } from '../utils/date.utils';

export class TaskService {
  private tasks: Map<string, Task> = new Map();
  private currentId: number = 1;

  constructor() {
    this.initializeDemoTasks();
  }

  private initializeDemoTasks(): void {
    const demoTasks: CreateTaskPayload[] = [
      {
        title: 'Apprendre TypeScript',
        description: 'Terminer le cours',
        priority: TaskPriority.HIGH,
        dueDate: DateUtils.addDays(new Date(), 7),
        tags: ['formation', 'programmation']
      },
      {
        title: 'Faire les courses',
        description: 'Acheter des fruits et légumes',
        priority: TaskPriority.MEDIUM,
        dueDate: DateUtils.addDays(new Date(), 2),
        tags: ['personnel']
      }
    ];
    demoTasks.forEach(task => this.createTask(task));
  }

  private generateId(): string {
    return `TASK-${Date.now()}-${this.currentId++}`;
  }

  createTask(payload: CreateTaskPayload): Task {
    const errors = Validator.validateCreateTask(payload);
    if (errors.length > 0) {
      throw new Error(`Erreur: ${errors.join(', ')}`);
    }

    const now = new Date();
    const newTask: Task = {
      id: this.generateId(),
      title: payload.title,
      description: payload.description,
      status: TaskStatus.PENDING,
      priority: payload.priority || TaskPriority.MEDIUM,
      createdAt: now,
      updatedAt: now,
      dueDate: payload.dueDate,
      tags: payload.tags || []
    };
    this.tasks.set(newTask.id, newTask);
    return newTask;
  }

  getAllTasks(): Task[] {
    return Array.from(this.tasks.values());
  }

  getTaskById(id: string): Task | null {
    return this.tasks.get(id) || null;
  }

  updateTask(payload: UpdateTaskPayload): Task | null {
    const task = this.tasks.get(payload.id);
    if (!task) return null;
    const updatedTask: Task = {
      ...task,
      title: payload.title ?? task.title,
      description: payload.description ?? task.description,
      status: payload.status ?? task.status,
      priority: payload.priority ?? task.priority,
      dueDate: payload.dueDate ?? task.dueDate,
      tags: payload.tags ?? task.tags,
      updatedAt: new Date()
    };
    this.tasks.set(payload.id, updatedTask);
    return updatedTask;
  }

  deleteTask(id: string): boolean {
    return this.tasks.delete(id);
  }

  getTasksByPriority(priority: TaskPriority): Task[] {
    return this.getAllTasks().filter(task => task.priority === priority);
  }

  getTasksByStatus(status: TaskStatus): Task[] {
    return this.getAllTasks().filter(task => task.status === status);
  }

  getOverdueTasks(): Task[] {
    const now = new Date();
    return this.getAllTasks().filter(task =>
      task.dueDate && task.dueDate < now && task.status !== TaskStatus.COMPLETED
    );
  }

  completeTask(id: string): Task | null {
    return this.updateTask({ id, status: TaskStatus.COMPLETED });
  }

  countTasksByStatus(): Record<TaskStatus, number> {
    const tasks = this.getAllTasks();
    return {
      [TaskStatus.PENDING]: tasks.filter(t => t.status === TaskStatus.PENDING).length,
      [TaskStatus.IN_PROGRESS]: tasks.filter(t => t.status === TaskStatus.IN_PROGRESS).length,
      [TaskStatus.COMPLETED]: tasks.filter(t => t.status === TaskStatus.COMPLETED).length,
      [TaskStatus.CANCELLED]: tasks.filter(t => t.status === TaskStatus.CANCELLED).length
    };
  }
}

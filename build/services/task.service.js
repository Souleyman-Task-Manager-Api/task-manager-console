"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskService = void 0;
const task_model_1 = require("../models/task.model");
const validator_utils_1 = require("../utils/validator.utils");
const date_utils_1 = require("../utils/date.utils");
class TaskService {
    constructor() {
        this.tasks = new Map();
        this.currentId = 1;
        this.initializeDemoTasks();
    }
    initializeDemoTasks() {
        const demoTasks = [
            {
                title: 'Apprendre TypeScript',
                description: 'Terminer le cours',
                priority: task_model_1.TaskPriority.HIGH,
                dueDate: date_utils_1.DateUtils.addDays(new Date(), 7),
                tags: ['formation', 'programmation']
            },
            {
                title: 'Faire les courses',
                description: 'Acheter des fruits et légumes',
                priority: task_model_1.TaskPriority.MEDIUM,
                dueDate: date_utils_1.DateUtils.addDays(new Date(), 2),
                tags: ['personnel']
            }
        ];
        demoTasks.forEach(task => this.createTask(task));
    }
    generateId() {
        return `TASK-${Date.now()}-${this.currentId++}`;
    }
    createTask(payload) {
        const errors = validator_utils_1.Validator.validateCreateTask(payload);
        if (errors.length > 0) {
            throw new Error(`Erreur: ${errors.join(', ')}`);
        }
        const now = new Date();
        const newTask = {
            id: this.generateId(),
            title: payload.title,
            description: payload.description,
            status: task_model_1.TaskStatus.PENDING,
            priority: payload.priority || task_model_1.TaskPriority.MEDIUM,
            createdAt: now,
            updatedAt: now,
            dueDate: payload.dueDate,
            tags: payload.tags || []
        };
        this.tasks.set(newTask.id, newTask);
        return newTask;
    }
    getAllTasks() {
        return Array.from(this.tasks.values());
    }
    getTaskById(id) {
        return this.tasks.get(id) || null;
    }
    updateTask(payload) {
        const task = this.tasks.get(payload.id);
        if (!task)
            return null;
        const updatedTask = {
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
    deleteTask(id) {
        return this.tasks.delete(id);
    }
    getTasksByPriority(priority) {
        return this.getAllTasks().filter(task => task.priority === priority);
    }
    getTasksByStatus(status) {
        return this.getAllTasks().filter(task => task.status === status);
    }
    getOverdueTasks() {
        const now = new Date();
        return this.getAllTasks().filter(task => task.dueDate && task.dueDate < now && task.status !== task_model_1.TaskStatus.COMPLETED);
    }
    completeTask(id) {
        return this.updateTask({ id, status: task_model_1.TaskStatus.COMPLETED });
    }
    countTasksByStatus() {
        const tasks = this.getAllTasks();
        return {
            [task_model_1.TaskStatus.PENDING]: tasks.filter(t => t.status === task_model_1.TaskStatus.PENDING).length,
            [task_model_1.TaskStatus.IN_PROGRESS]: tasks.filter(t => t.status === task_model_1.TaskStatus.IN_PROGRESS).length,
            [task_model_1.TaskStatus.COMPLETED]: tasks.filter(t => t.status === task_model_1.TaskStatus.COMPLETED).length,
            [task_model_1.TaskStatus.CANCELLED]: tasks.filter(t => t.status === task_model_1.TaskStatus.CANCELLED).length
        };
    }
}
exports.TaskService = TaskService;

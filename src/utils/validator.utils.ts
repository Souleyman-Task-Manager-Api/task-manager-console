import { CreateTaskPayload, TaskPriority } from '../models/task.model';
import { CreateUserPayload, UserRole } from '../models/user.model';

export class Validator {
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static validateCreateTask(payload: CreateTaskPayload): string[] {
    const errors: string[] = [];
    if (!payload.title || payload.title.trim().length === 0) {
      errors.push('Le titre est obligatoire');
    } else if (payload.title.length < 3) {
      errors.push('Le titre doit contenir au moins 3 caractères');
    }
    if (!payload.description || payload.description.trim().length === 0) {
      errors.push('La description est obligatoire');
    }
    return errors;
  }

  static validateCreateUser(payload: CreateUserPayload): string[] {
    const errors: string[] = [];
    if (!payload.username || payload.username.trim().length < 3) {
      errors.push('Le nom d\'utilisateur doit contenir au moins 3 caractères');
    }
    if (!payload.email || !this.isValidEmail(payload.email)) {
      errors.push('Email invalide');
    }
    return errors;
  }

  static isNullOrUndefined<T>(value: T | null | undefined): value is null | undefined {
    return value === null || value === undefined;
  }
}

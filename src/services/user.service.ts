import { User, UserRole, CreateUserPayload } from '../models/user.model';
import { Validator } from '../utils/validator.utils';

export class UserService {
  private users: Map<string, User> = new Map();
  private currentId: number = 1;

  constructor() {
    this.createUser({ username: 'admin', email: 'admin@example.com', role: UserRole.ADMIN });
    this.createUser({ username: 'john_doe', email: 'john@example.com', role: UserRole.USER });
  }

  private generateId(): string {
    return `USER-${Date.now()}-${this.currentId++}`;
  }

  createUser(payload: CreateUserPayload): User {
    const errors = Validator.validateCreateUser(payload);
    if (errors.length > 0) throw new Error(`Erreur: ${errors.join(', ')}`);
    const newUser: User = {
      id: this.generateId(),
      username: payload.username,
      email: payload.email,
      role: payload.role || UserRole.USER,
      createdAt: new Date(),
      isActive: true
    };
    this.users.set(newUser.id, newUser);
    return newUser;
  }

  getAllUsers(): User[] {
    return Array.from(this.users.values());
  }

  getUserById(id: string): User | null {
    return this.users.get(id) || null;
  }
}

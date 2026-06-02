"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const user_model_1 = require("../models/user.model");
const validator_utils_1 = require("../utils/validator.utils");
class UserService {
    constructor() {
        this.users = new Map();
        this.currentId = 1;
        this.createUser({ username: 'admin', email: 'admin@example.com', role: user_model_1.UserRole.ADMIN });
        this.createUser({ username: 'john_doe', email: 'john@example.com', role: user_model_1.UserRole.USER });
    }
    generateId() {
        return `USER-${Date.now()}-${this.currentId++}`;
    }
    createUser(payload) {
        const errors = validator_utils_1.Validator.validateCreateUser(payload);
        if (errors.length > 0)
            throw new Error(`Erreur: ${errors.join(', ')}`);
        const newUser = {
            id: this.generateId(),
            username: payload.username,
            email: payload.email,
            role: payload.role || user_model_1.UserRole.USER,
            createdAt: new Date(),
            isActive: true
        };
        this.users.set(newUser.id, newUser);
        return newUser;
    }
    getAllUsers() {
        return Array.from(this.users.values());
    }
    getUserById(id) {
        return this.users.get(id) || null;
    }
}
exports.UserService = UserService;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Validator = void 0;
class Validator {
    static isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    static validateCreateTask(payload) {
        const errors = [];
        if (!payload.title || payload.title.trim().length === 0) {
            errors.push('Le titre est obligatoire');
        }
        else if (payload.title.length < 3) {
            errors.push('Le titre doit contenir au moins 3 caractères');
        }
        if (!payload.description || payload.description.trim().length === 0) {
            errors.push('La description est obligatoire');
        }
        return errors;
    }
    static validateCreateUser(payload) {
        const errors = [];
        if (!payload.username || payload.username.trim().length < 3) {
            errors.push('Le nom d\'utilisateur doit contenir au moins 3 caractères');
        }
        if (!payload.email || !this.isValidEmail(payload.email)) {
            errors.push('Email invalide');
        }
        return errors;
    }
    static isNullOrUndefined(value) {
        return value === null || value === undefined;
    }
}
exports.Validator = Validator;

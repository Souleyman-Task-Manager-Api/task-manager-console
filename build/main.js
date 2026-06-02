"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const task_service_1 = require("./services/task.service");
const user_service_1 = require("./services/user.service");
const task_model_1 = require("./models/task.model");
const date_utils_1 = require("./utils/date.utils");
console.log('\n');
console.log('╔══════════════════════════════════════════════════════════╗');
console.log('║           📋 TASK MANAGER v1.0 - TypeScript              ║');
console.log('║           Gestionnaire de Tâches Personnel               ║');
console.log('╚══════════════════════════════════════════════════════════╝\n');
const taskService = new task_service_1.TaskService();
const userService = new user_service_1.UserService();
console.log('📋 LISTE COMPLÈTE DES TÂCHES');
console.log('═'.repeat(50));
taskService.getAllTasks().forEach((task, index) => {
    console.log(`\n${index + 1}. ${task.title}`);
    console.log(`   📝 ${task.description}`);
    console.log(`   🏷️  Priorité: ${task.priority}`);
    console.log(`   📅 Créée: ${date_utils_1.DateUtils.formatDate(task.createdAt)}`);
    if (task.dueDate)
        console.log(`   ⏰ Échéance: ${date_utils_1.DateUtils.formatDate(task.dueDate)}`);
    console.log(`   ✅ Statut: ${task.status}`);
});
const stats = taskService.countTasksByStatus();
console.log('\n📊 STATISTIQUES');
console.log('═'.repeat(50));
console.log(`   📌 Total: ${taskService.getAllTasks().length}`);
console.log(`   ⏳ En attente: ${stats[task_model_1.TaskStatus.PENDING]}`);
console.log(`   ✅ Terminées: ${stats[task_model_1.TaskStatus.COMPLETED]}`);
const overdue = taskService.getOverdueTasks();
if (overdue.length > 0) {
    console.log('\n⚠️ TÂCHES EN RETARD');
    console.log('═'.repeat(50));
    overdue.forEach(task => console.log(`   • ${task.title}`));
}
console.log('\n👥 UTILISATEURS');
console.log('═'.repeat(50));
userService.getAllUsers().forEach(user => {
    console.log(`   • ${user.username} (${user.email}) - ${user.role}`);
});
console.log('\n✅ Application terminée\n');

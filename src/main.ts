import { TaskService } from './services/task.service';
import { UserService } from './services/user.service';
import { TaskStatus, TaskPriority } from './models/task.model';
import { DateUtils } from './utils/date.utils';

console.log('\n');
console.log('╔══════════════════════════════════════════════════════════╗');
console.log('║           📋 TASK MANAGER v1.0 - TypeScript              ║');
console.log('║           Gestionnaire de Tâches Personnel               ║');
console.log('╚══════════════════════════════════════════════════════════╝\n');

const taskService = new TaskService();
const userService = new UserService();

console.log('📋 LISTE COMPLÈTE DES TÂCHES');
console.log('═'.repeat(50));
taskService.getAllTasks().forEach((task, index) => {
  console.log(`\n${index + 1}. ${task.title}`);
  console.log(`   📝 ${task.description}`);
  console.log(`   🏷️  Priorité: ${task.priority}`);
  console.log(`   📅 Créée: ${DateUtils.formatDate(task.createdAt)}`);
  if (task.dueDate) console.log(`   ⏰ Échéance: ${DateUtils.formatDate(task.dueDate)}`);
  console.log(`   ✅ Statut: ${task.status}`);
});

const stats = taskService.countTasksByStatus();
console.log('\n📊 STATISTIQUES');
console.log('═'.repeat(50));
console.log(`   📌 Total: ${taskService.getAllTasks().length}`);
console.log(`   ⏳ En attente: ${stats[TaskStatus.PENDING]}`);
console.log(`   ✅ Terminées: ${stats[TaskStatus.COMPLETED]}`);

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

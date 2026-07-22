import {
    createTask,
    getTasks,
    updateTask,
    deleteTask
} from '../controllers/taskControllers.js';
import { authenticate } from '../middlewares/auth.js';

export async function taskRoutes(app) {
    app.addHook('onRequest', authenticate);

    app.post('/tasks', createTask);
    app.get('/tasks', getTasks);
    app.put('/tasks/:id', updateTask);
    app.delete('/tasks/:id', deleteTask);
}
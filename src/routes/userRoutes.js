import { createUser, loginUser } from '../controllers/userController.js';

export async function userRoutes(app) {
    app.post('/signup', createUser);
    app.post('/login', loginUser);
}
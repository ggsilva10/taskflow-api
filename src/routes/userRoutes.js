import { createUser, loginUser } from '../controllers/userController.js';
import { authenticate } from '../middlewares/auth.js';

export async function userRoutes(app) {
  // Rotas públicas
  app.post('/signup', createUser);
  app.post('/login', loginUser);

  // Rota protegida (usa o hook preHandler)
  app.get('/me', { preHandler: [authenticate] }, async (request, reply) => {
    // request.user.sub contém o ID do usuário extraído do JWT
    return {
      message: 'Acesso autorizado!',
      userId: request.user.sub,
      userPayload: request.user,
    };
  });
}
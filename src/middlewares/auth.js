export async function authenticate(request, reply) {
  try {
    // O plugin do Fastify verifica o token JWT no header "Authorization"
    await request.jwtVerify();
  } catch (err) {
    return reply.status(401).send({ message: 'Token de autenticação inválido ou ausente.' });
  }
}
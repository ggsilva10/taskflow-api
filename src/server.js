import Fastify from 'fastify';
import dotenv from 'dotenv';
import fastifyPostgres from '@fastify/postgres';
import fastifyJwt from '@fastify/jwt';
import { userRoutes } from './routes/userRoutes.js';
import { taskRoutes } from './routes/taskRoutes.js';

dotenv.config();

const app = Fastify({ logger: true });

app.register(fastifyPostgres, {
  connectionString: process.env.DATABASE_URL
});

app.register(fastifyJwt, {
  secret: process.env.JWT_SECRET || 'secret-fallback'
})

app.register(userRoutes);
app.register(taskRoutes);

const start = async () => {
  try {
    await app.listen({ port: 3000 });
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
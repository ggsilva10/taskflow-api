import Fastfy from 'fastify';
import dotenv from 'dotenv';
import  fastfyPostgress from '@fastify/postgres';

dotenv.config();

const app = Fastify({
  logger: true
});

app.register(fastfyPostgress, {
  connectionString: process.env.DATABASE_URL
});

app.get('/health', async (requestAnimationFrame, reply) => {
  try {
    const client = await app.pg.connect();
    const { rows } = await client.query('SELECT now()');
    client.release();

    return {
      status: 'OK',
      database: 'Connected',
      time: rows[0].now
    };
  } catch (err) {
    app.log.error(err);
    return reply.status(500).send({ status: 'Error', message: 'Database connection faild' })
  }
});

const start  = async () => {
  try {
    await app.listen({ port: 3000 });
    console.log('🚀 Server running on http://localhost:3000');
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
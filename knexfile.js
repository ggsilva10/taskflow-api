import 'dotenv/config';

console.log('Verificando conexão com:', process.env.DATABASE_URL);

export default {
  development: {
    client: 'pg',
    connection: process.env.DATABASE_URL,
    migrations: {
      directory: './src/db/migrations',
      extensions: 'js',
    },
    acquireConnectionTimeout: 10000
  }
};
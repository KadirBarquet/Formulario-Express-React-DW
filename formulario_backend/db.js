import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config(); // Archivo .env

// Crear parámetros de conexión
const connection = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD,
}

// Conectar con pool
const pool = new Pool(connection);

// Probar conexión al iniciar (opcional, para debug)
pool.connect((err, client, release) => {
  if (err) {
    return console.error('Error conectando a PostgreSQL:', err.stack);
  }
  console.log('Conexión a PostgreSQL exitosa!');
  release();
});

export default pool;
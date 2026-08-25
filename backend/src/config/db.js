const { Pool } = require('pg')

if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL nao definida. Configure a variavel de ambiente antes de iniciar o servidor.');
}

const pool = new Pool ({
    connectionString: process.env.DATABASE_URL,
    ssl:{
        rejectUnauthorized: false

    }
});
pool.connect()
  .then(client => {
    console.log('Conectado ao Neon/PostgreSQL com sucesso!');
    client.release();
  })
  .catch(err => {
    console.error('Erro ao conectar no banco:', err.message);
  });

module.exports = pool;

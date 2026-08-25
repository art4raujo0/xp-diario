if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET nao definida. Configure a variavel de ambiente antes de iniciar o servidor.');
}

module.exports = { JWT_SECRET: process.env.JWT_SECRET };

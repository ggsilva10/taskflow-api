import bcrypt from 'bcrypt';
import db from '../db/index.js';

export async function createUser(request, reply) {
    const { name, email, password } = request.body;

    // 1. Validação simples
    if (!name || !email || !password) {
        return reply.status(400).send({ message: 'Todos os campos são obrigatórios!' });
    }

    try {
        // 2. Verificar se o e-mail já existe (FORMA CORRETA)
        const userExists = await db('users').where('email', email).first();

        if (userExists) {
            return reply.status(400).send({ message: 'E-mail já cadastrado no sistema.' });
        }

        // 3. Criptografar a senha
        const passwordHash = await bcrypt.hash(password, 10);

        // 4. Salvar no banco de dados
        const [newUser] = await db('users')
            .insert({
                name,
                email,
                password: passwordHash,
            })
            .returning(['id', 'name', 'email', 'created_at']);

        return reply.status(201).send(newUser);
    } catch (error) {
        request.log.error(error);
        return reply.status(500).send({ message: 'Erro interno do servidor ao criar usuário.' });
    }
}

export async function loginUser(request, reply) {
    const { email, password } = request.body;

    if (!email || !password) {
        return reply.status(400).send({ message: 'E-mail e senha são obrigatórios.' });
    }

    try {
        // 1. Buscar usuário pelo e-mail
        const user = await db('users').where('email', email).first();

        if (!user) {
            return reply.status(401).send({ message: 'Credenciais inválidas.' });
        }

        // 2. Comparar a senha enviada com o hash salvo
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return reply.status(401).send({ message: 'Credenciais inválidas.' });
        }

        // 3. Gerar o token JWT (payload inclui o id e nome do usuário)
        const token = request.server.jwt.sign(
            { name: user.name },
            { sub: user.id, expiresIn: '7d' } // Expira em 7 dias
        );

        return reply.status(200).send({
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            },
            token
        });
    } catch (error) {
        request.log.error(error);
        return reply.status(500).send({ message: 'Erro interno do servidor ao realizar login.' });
    }
}
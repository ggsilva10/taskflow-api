import db from '../db/index.js';

// 1. Criar Tarefa (POST /tasks)
export async function createTask(request, reply) {
  const { title, description } = request.body;
  const userId = request.user.sub; // ID extraído do Token JWT pelo middleware

  if (!title) {
    return reply.status(400).send({ message: 'O título da tarefa é obrigatório.' });
  }

  try {
    const [newTask] = await db('tasks')
      .insert({
        title,
        description,
        user_id: userId
      })
      .returning('*');

    return reply.status(201).send(newTask);
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ message: 'Erro ao criar tarefa.' });
  }
}

// 2. Listar Tarefas do Usuário (GET /tasks)
export async function getTasks(request, reply) {
  const userId = request.user.sub;

  try {
    const tasks = await db('tasks')
      .where('user_id', userId)
      .orderBy('created_at', 'desc');

    return reply.status(200).send(tasks);
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ message: 'Erro ao buscar tarefas.' });
  }
}

// 3. Atualizar Tarefa (PUT /tasks/:id)
export async function updateTask(request, reply) {
  const { id } = request.params;
  const { title, description, status } = request.body;
  const userId = request.user.sub;

  try {
    // Garante que a tarefa pertence ao usuário antes de alterar
    const task = await db('tasks')
      .where({ id, user_id: userId })
      .first();

    if (!task) {
      return reply.status(404).send({ message: 'Tarefa não encontrada.' });
    }

    const [updatedTask] = await db('tasks')
      .where({ id, user_id: userId })
      .update({
        title: title !== undefined ? title : task.title,
        description: description !== undefined ? description : task.description,
        status: status !== undefined ? status : task.status,
        updated_at: db.fn.now()
      })
      .returning('*');

    return reply.status(200).send(updatedTask);
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ message: 'Erro ao atualizar tarefa.' });
  }
}

// 4. Deletar Tarefa (DELETE /tasks/:id)
export async function deleteTask(request, reply) {
  const { id } = request.params;
  const userId = request.user.sub;

  try {
    const deletedCount = await db('tasks')
      .where({ id, user_id: userId })
      .delete();

    if (!deletedCount) {
      return reply.status(404).send({ message: 'Tarefa não encontrada.' });
    }

    return reply.status(204).send();
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ message: 'Erro ao deletar tarefa.' });
  }
}
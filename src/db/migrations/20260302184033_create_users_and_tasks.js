export const up = function (knex) {
    return knex.schema
        .createTable('users', (table) => {
            table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
            table.string('name').notNullable();
            table.string('email').unique().notNullable();
            table.string('password').notNullable();
            table.timestamp('created_at').defaultTo(knex.fn.now());
        })
        .createTable('tasks', (table) => {
            table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
            table.string('title').notNullable();
            table.text('description');
            table.string('status').defaultTo('pending');
            table.timestamp('created_at').defaultTo(knex.fn.now());
            table.timestamp('updated_at').defaultTo(knex.fn.now());

            // Relacionamento: Cada tarefa pertence a um usuário
            table.uuid('user_id')
                .references('id')
                .inTable('users')
                .onDelete('CASCADE');
        });
};

export const down = function (knex) {
    return knex.schema
        .dropTableIfExists('tasks')
        .dropTableIfExists('users');
};
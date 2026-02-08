import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const sessions = sqliteTable('sessions', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  title: text('title').notNull(),
  scheduledAt: text('scheduled_at').notNull(),
  status: text('status').notNull().default('scheduled'),
  createdAt: text('created_at').notNull(),
});

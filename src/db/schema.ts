import { sqliteTable, integer, text, real } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  name: text('name').notNull(),
  role: text('role').notNull().default('user'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const analyses = sqliteTable('analyses', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  userId: integer('user_id').references(() => users.id),
  type: text('type').notNull(),
  inputContent: text('input_content').notNull(),
  title: text('title'),
  verdict: text('verdict'),
  confidence: real('confidence'),
  content: text('content'),
  keyFindings: text('key_findings', { mode: 'json' }),
  recommendation: text('recommendation'),
  metadata: text('metadata', { mode: 'json' }),
  status: text('status').notNull().default('pending'),
  adminNotes: text('admin_notes'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const evidence = sqliteTable('evidence', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  analysisId: integer('analysis_id').notNull().references(() => analyses.id),
  type: text('type').notNull(),
  title: text('title').notNull(),
  description: text('description'),
  url: text('url'),
  author: text('author'),
  date: text('date'),
  reliability: real('reliability'),
  createdAt: text('created_at').notNull(),
});
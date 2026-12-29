import { pgTable, uuid, text, timestamp, unique } from 'drizzle-orm/pg-core';


export const profiles = pgTable('profiles', {
  id: uuid('id').primaryKey(),
  name: text('name').notNull(),
  avatarPath: text('avatar_path'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
}).enableRLS();

export const projects = pgTable('projects', {
    id: uuid('id').defaultRandom().primaryKey(),
    name: text('name').notNull(),
    description: text('description').notNull(),
    ownerId: uuid('owner_id').notNull().references(() => profiles.id),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    archivedAt: timestamp('archived_at', { withTimezone: true })
}).enableRLS();

export const project_members = pgTable('project_members', {
    id: uuid('id').defaultRandom().primaryKey(),
    projectId: uuid('project_id').notNull().references(() => projects.id),
    userId: uuid('user_id').notNull().references(() => profiles.id),
    role: text('role', { enum: ['leader', 'member'] }).notNull(),
    status: text('status', { enum: ['active', 'left'] }).default('active').notNull(),
    joinedAt: timestamp('joined_at', { withTimezone: true }).defaultNow().notNull(),
}, (table) => [
  unique().on(table.projectId, table.userId),
]).enableRLS();
import { db, schema } from './index.js';

// Clear existing data
db.delete(schema.sessions).run();

// Insert seed data
db.insert(schema.sessions)
  .values([
    {
      title: 'Technical Interview - Frontend',
      scheduledAt: '2026-02-10T10:00:00Z',
      status: 'scheduled',
      createdAt: new Date().toISOString(),
    },
    {
      title: 'System Design Review',
      scheduledAt: '2026-02-11T14:00:00Z',
      status: 'scheduled',
      createdAt: new Date().toISOString(),
    },
    {
      title: 'Behavioral Interview',
      scheduledAt: '2026-02-08T09:00:00Z',
      status: 'completed',
      createdAt: new Date().toISOString(),
    },
    {
      title: 'Coding Challenge',
      scheduledAt: '2026-02-09T11:00:00Z',
      status: 'in_progress',
      createdAt: new Date().toISOString(),
    },
  ])
  .run();

console.log('Seed data inserted successfully!');

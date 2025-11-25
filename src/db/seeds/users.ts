import { db } from '@/db';
import { users } from '@/db/schema';
import * as bcrypt from 'bcrypt';

async function main() {
    const timestamp = new Date().toISOString();

    const sampleUsers = [
        {
            email: 'admin@veriquant.ai',
            password: await bcrypt.hash('Admin123!', 10),
            name: 'Admin User',
            role: 'admin',
            createdAt: timestamp,
            updatedAt: timestamp,
        },
        {
            email: 'john.doe@example.com',
            password: await bcrypt.hash('User123!', 10),
            name: 'John Doe',
            role: 'user',
            createdAt: timestamp,
            updatedAt: timestamp,
        },
        {
            email: 'jane.smith@example.com',
            password: await bcrypt.hash('User123!', 10),
            name: 'Jane Smith',
            role: 'user',
            createdAt: timestamp,
            updatedAt: timestamp,
        },
    ];

    await db.insert(users).values(sampleUsers);
    
    console.log('✅ Users seeder completed successfully');
}

main().catch((error) => {
    console.error('❌ Seeder failed:', error);
});
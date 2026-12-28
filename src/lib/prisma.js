import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/generated/prisma/client';

const globalForPrisma = globalThis

const prisma =
    globalForPrisma.prisma ??
    new PrismaClient({
        adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
    });

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma;
}

export default prisma


// import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
// import { PrismaClient } from '@/generated/prisma/client';

// const globalForPrisma = globalThis

// const prisma =
//     globalForPrisma.prisma ??
//     new PrismaClient({
//         adapter: new PrismaBetterSqlite3({ url: process.env.DATABASE_URL }),
//     });

// if (process.env.NODE_ENV !== 'production') {
//     globalForPrisma.prisma = prisma;
// }

// export default prisma;
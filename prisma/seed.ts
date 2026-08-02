import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  const passwordHash = await bcrypt.hash('password123', 10);

  const users = [
    {
      name: 'Ayesha Rahman',
      email: 'ayesha@lifelink.org',
      passwordHash,
      bloodGroup: 'O+',
      location: 'Dhaka',
      timesDonated: 6,
      role: 'Donor',
    },
    {
      name: 'Ava Khan',
      email: 'ava@lifelink.org',
      passwordHash,
      bloodGroup: 'O+',
      location: 'Dhaka',
      timesDonated: 8,
      role: 'Donor',
    },
    {
      name: 'Rahim Sarker',
      email: 'rahim@lifelink.org',
      passwordHash,
      bloodGroup: 'A-',
      location: 'Chittagong',
      timesDonated: 4,
      role: 'Donor',
    },
    {
      name: 'Sadia Noor',
      email: 'sadia@lifelink.org',
      passwordHash,
      bloodGroup: 'B+',
      location: 'Sylhet',
      timesDonated: 5,
      role: 'Donor',
    },
  ];

  for (const u of users) {
    const user = await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: u,
    });
    console.log(`Upserted user: ${user.name}`);
  }
  
  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

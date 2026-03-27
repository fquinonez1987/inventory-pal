import { PrismaClient, Role } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: 'admin@inventorypal.app' },
    update: {},
    create: {
      email: 'admin@inventorypal.app',
      name: 'Primary Admin',
      role: Role.ADMIN,
      passwordHash: 'demo-admin-password-hash'
    }
  });

  await prisma.user.upsert({
    where: { email: 'staff@inventorypal.app' },
    update: {},
    create: {
      email: 'staff@inventorypal.app',
      name: 'Line Cook Staff',
      role: Role.STAFF,
      passwordHash: 'demo-staff-password-hash'
    }
  });

  const items = [
    { name: 'Tomatoes', category: 'Produce', unit: 'kg', parLevel: 12, currentStock: 8.5 },
    { name: 'Mozzarella', category: 'Dairy', unit: 'kg', parLevel: 7, currentStock: 5.25 },
    { name: 'Olive Oil', category: 'Pantry', unit: 'L', parLevel: 9, currentStock: 11 }
  ];

  for (const item of items) {
    await prisma.item.upsert({
      where: { name_unit: { name: item.name, unit: item.unit } },
      update: {
        category: item.category,
        parLevel: item.parLevel,
        currentStock: item.currentStock
      },
      create: item
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

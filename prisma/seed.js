const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const email = 'admin@easyfurnish.com';
  const name = 'Admin User';
  const defaultPassword = 'admin123';
  
  console.log('Seeding database...');
  
  // Check if admin already exists
  const existingAdmin = await prisma.admin.findUnique({
    where: { email }
  });
  
  if (existingAdmin) {
    console.log(`Admin user ${email} already exists.`);
    return;
  }
  
  const hashedPassword = await bcrypt.hash(defaultPassword, 10);
  
  const admin = await prisma.admin.create({
    data: {
      email,
      name,
      password: hashedPassword
    }
  });
  
  console.log(`Successfully seeded admin user: ${admin.email} (Password: ${defaultPassword})`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

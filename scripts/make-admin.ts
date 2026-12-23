import { PrismaClient, Role } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email) {
    console.error("Usage: npm run make-admin -- my@email.com");
    process.exitCode = 1;
    return;
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    console.error(
      `No registered user found for ${email}. Register first, then run this command again.`,
    );
    process.exitCode = 1;
    return;
  }

  if (user.role === Role.ADMIN) {
    console.info(`${email} is already an admin.`);
    return;
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { role: Role.ADMIN },
  });
  console.info(`${email} is now an admin.`);
}

main()
  .catch((error: unknown) => {
    console.error(
      "Could not update the user role:",
      error instanceof Error ? error.message : "Unknown error",
    );
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());

import prisma from "@/shared/prisma";
import { Role, UserStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

export const createInitialAdmin = async (
  name: string,
  email: string,
  password: string,
) => {
  const existing = await prisma.user.findFirst({
    where: { role: Role.ADMIN },
  });

  if (existing) {
    throw new Error("Admin already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: Role.ADMIN,
      status: UserStatus.ACTIVE,
    },
  });

  return admin;
};

export const getAllUsers = async () => {
  return prisma.user.findMany({
    orderBy: { createdAt: "desc" },
  });
};

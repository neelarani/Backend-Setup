import ApiError from "@/app/errors/ApiError";
import prisma from "@/shared/prisma";
import { Role } from "@prisma/client";
import bcrypt from "bcrypt";
import crypto from "crypto";

export const inviteUser = async (email: string, role: Role) => {
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new ApiError(400, "User already exists");
  }

  const token = crypto.randomUUID();

  const invite = await prisma.invite.create({
    data: {
      email,
      role,
      token,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
  });

  return invite;
};

export const registerViaInvite = async (
  token: string,
  name: string,
  password: string,
) => {
  const invite = await prisma.invite.findUnique({ where: { token } });

  if (!invite) {
    throw new ApiError(400, "Invalid invite token");
  }

  if (invite.acceptedAt) {
    throw new ApiError(400, "Invite already used");
  }

  if (invite.expiresAt < new Date()) {
    throw new ApiError(400, "Invite expired");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email: invite.email,
      password: hashedPassword,
      role: invite.role,
      status: "ACTIVE",
      invitedAt: invite.createdAt,
    },
  });

  await prisma.invite.update({
    where: { id: invite.id },
    data: { acceptedAt: new Date() },
  });

  return user;
};

export const login = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    throw new ApiError(404, "User not found");
  }

  if (user.status === "INACTIVE") {
    throw new ApiError(403, "Account deactivated");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid credentials");
  }

  return user;
};

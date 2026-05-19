import checkAuth from "@/app/middlewares/checkAuth";

import { validateRequest } from "@/app/middlewares/validationRequest";
import { Role } from "@prisma/client";
import { Router } from "express";
import * as controller from "./auth.controller";
import * as validation from "./auth.validation";

const router = Router();

router.post(
  "/invite",
  checkAuth(Role.ADMIN),
  validateRequest(validation.inviteUserSchema),
  controller.inviteUser,
);

router.post(
  "/register-via-invite",
  validateRequest(validation.registerViaInviteSchema),
  controller.registerViaInvite,
);

router.post(
  "/login",
  validateRequest(validation.loginSchema),
  controller.login,
);

export default router;

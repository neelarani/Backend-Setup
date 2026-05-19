import { validateRequest } from "@/app/middlewares/validationRequest";
import { Router } from "express";
import * as controller from "./user.controller";
import * as validation from "./user.validation";

const router = Router();

router.post(
  "/create-admin",
  validateRequest(validation.createAdmin),
  controller.createInitialAdmin,
);

export default router;

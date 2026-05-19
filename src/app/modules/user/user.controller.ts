import { catchAsync, HTTP_CODE, sendResponse } from "@/shared";
import { Request, Response } from "express";
import * as service from "./user.service";

export const createInitialAdmin = catchAsync(
  async (req: Request, res: Response) => {
    const { name, email, password } = req.body;

    const admin = await service.createInitialAdmin(name, email, password);

    sendResponse(res, {
      success: true,
      statusCode: HTTP_CODE.CREATED,
      message: "Admin created successfully",
      data: admin,
    });
  },
);

export const getAllUsers = catchAsync(async (req: Request, res: Response) => {
  const users = await service.getAllUsers();

  sendResponse(res, {
    success: true,
    statusCode: HTTP_CODE.OK,
    message: "Users fetched successfully",
    data: users,
  });
});

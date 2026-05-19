import { HTTP_CODE } from "@/shared";
import catchAsync from "@/shared/catchAsync";
import sendResponse from "@/shared/sendResponse";
import * as service from "./auth.service";

export const inviteUser = catchAsync(async (req, res) => {
  const { email, role } = req.body;

  const invite = await service.inviteUser(email, role);

  sendResponse(res, {
    success: true,
    statusCode: HTTP_CODE.CREATED,
    message: "Invite sent successfully",
    data: {
      inviteLink: `http://localhost:3000/register?token=${invite.token}`,
    },
  });
});

export const registerViaInvite = catchAsync(async (req, res) => {
  const { token, name, password } = req.body;

  const user = await service.registerViaInvite(token, name, password);

  sendResponse(res, {
    success: true,
    statusCode: HTTP_CODE.OK,
    message: "Registration successful",
    data: user,
  });
});

export const login = catchAsync(async (req, res) => {
  const { email, password } = req.body;

  const user = await service.login(email, password);

  sendResponse(res, {
    success: true,
    statusCode: HTTP_CODE.OK,
    message: "Login successful",
    data: user,
  });
});

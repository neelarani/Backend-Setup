import * as modules from "@/app/modules";
import { Router } from "express";

const moduleRoutes: Array<{ path: string; route: Router }> = [
  {
    path: "/auth",
    route: modules.authRoutes,
  },
  { path: "/user", route: modules.userRoutes },
];

export default moduleRoutes.reduce(
  (router, { path, route }) => router.use(path, route),
  Router(),
);

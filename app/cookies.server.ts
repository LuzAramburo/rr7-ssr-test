import { createCookie } from "react-router";

export const flowCookie = createCookie("flow-session", {
  httpOnly: true,
  sameSite: "lax",
  secrets: ["s3cr3t-flow-key"], // TODO: move to env var before production
  maxAge: 60 * 60 * 24, // 1 day
});

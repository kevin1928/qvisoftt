import crypto from "crypto";
import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

const nodeEnv = process.env.NODE_ENV || "development";
const isProd = nodeEnv === "production";

function optionalEnv(name: string, fallback: string): string {
  const value = process.env[name]?.trim();
  return value || fallback;
}

const rawJwtSecret = process.env.JWT_SECRET?.trim();
if (isProd && !rawJwtSecret) {
  console.warn(
    "[Config Warning] JWT_SECRET not set in production — using ephemeral in-memory secret."
  );
}
const jwtSecret =
  rawJwtSecret && rawJwtSecret.length >= 32
    ? rawJwtSecret
    : rawJwtSecret ||
      (isProd
        ? crypto.randomBytes(32).toString("hex")
        : "qvisoft-dev-only-secret-do-not-use-in-production");

export const env = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv,
  isProd,
  mongodbUri: optionalEnv("MONGODB_URI", ""),
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  clientUrl: optionalEnv("CLIENT_URL", "http://localhost:3000"),
  crossSiteCookies: process.env.CROSS_SITE_COOKIES === "true",
} as const;

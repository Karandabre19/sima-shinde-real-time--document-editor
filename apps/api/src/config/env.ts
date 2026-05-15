import { config } from "dotenv";
import { z } from "zod";

config({ path: ".env", quiet: true });

const envSchema = z.object({
  PORT: z.coerce
    .number({
      error: "PORT must be a number",
    })
    .int("PORT must be an integer")
    .min(1, "PORT must be greater than 0")
    .max(65535, "PORT must be less than or equal to 65535"),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  DIRECT_URL: z.string().min(1, "DIRECT_URL is required"),
  CLIENT_URL: z.url("CLIENT_URL must be a valid URL"),
});

const formatEnvErrors = (error: z.ZodError): string => {
  return error.issues
    .map((issue) => {
      const field = issue.path.join(".") || "ENV";

      return `- ${field}: ${issue.message}`;
    })
    .join("\n");
};

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error(
    [
      "Environment validation failed.",
      "Fix the following variables in apps/api/.env:",
      formatEnvErrors(parsedEnv.error),
    ].join("\n"),
  );

  process.exit(1);
}

export const env = parsedEnv.data;

export type Env = typeof env;

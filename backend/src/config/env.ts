import "dotenv/config"

type IEnv = {
  MONGO_URL: string;
  PORT: string;
  FRONTEND_URL: string;
  JWT_SECRET: string;
};

export const env: IEnv = {
  MONGO_URL: process.env.MONGO_URL ?? "",
  PORT: process.env.PORT ?? "",
  FRONTEND_URL: process.env.FRONTEND_URL ?? "",
  JWT_SECRET: process.env.JWT_SECRET ?? "",
};

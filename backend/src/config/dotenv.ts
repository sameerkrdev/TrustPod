import { config } from "dotenv";
import { cleanEnv, port, str } from "envalid";
import path from "node:path";

config({
  path: path.join(__dirname, "../../.env"),
});

const env = cleanEnv(process.env, {
  PORT: port({ default: 3000 }),
  NODE_ENV: str({
    choices: ["development", "test", "production"],
    default: "development",
  }),
  DATABASE_URL: str({
    desc: "PostgreSQL connection string",
  }),
  // Firebase Admin — uses GOOGLE_APPLICATION_CREDENTIALS env var
  // pointing to the service account JSON file path.
  // Optional here because firebase-admin can also use ADC.
  GOOGLE_APPLICATION_CREDENTIALS: str({
    // default: "",
    desc: "Path to Firebase service account JSON (optional if using ADC)",
  }),
});

export default env;

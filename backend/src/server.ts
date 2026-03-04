import env from "./config/dotenv";
import app from "./app";
import logger from "./config/logger";

app.listen(env.PORT, () => {
  logger.info(`TrustPod API running on port ${env.PORT}`);
});

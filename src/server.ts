import app from "./app";
import config from "./config";
import { initDB } from "./db";

const startServer = async () => {
  await initDB();

  if (!process.env.VERCEL) {
    app.listen(config.port, () => {
      console.log(`Server is running on port ${config.port}`);
    });
  }
};

void startServer().catch((error) => {
  console.error("Failed to start EventHive API:", error);
  if (!process.env.VERCEL) {
    process.exit(1);
  }
});

export default app;

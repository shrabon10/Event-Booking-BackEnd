// import dotenv from "dotenv";
// import path from "path";

// dotenv.config({
//   path: path.join(process.cwd(), ".env"),
// });

// const config = {
//   port: Number(process.env.PORT),
//   database_url: process.env.DATABASE_URL as string,
//   jwt_secret: process.env.JWT_SECRET as string,
//   jwt_expires_in: process.env.JWT_EXPIRES_IN as string,
// };

// export default config;

import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.resolve(process.cwd(), ".env"),
});

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is missing. Check your .env file.");
}

const config = {
  port: Number(process.env.PORT) || 5001,
  database_url: databaseUrl,
  jwt_secret: process.env.JWT_SECRET as string,
  jwt_expires_in: process.env.JWT_EXPIRES_IN || "7d",
};

export default config;

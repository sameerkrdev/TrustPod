import type { Request, Response, NextFunction } from "express";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import type { HttpError } from "http-errors";
import logger from "./config/logger";
import apiRoutes from "./routes/index";

const app = express();

// ─── Global Middleware ──────────────────────────────────

app.use(cors());
app.use(express.json());

// Morgan logs HTTP requests via Winston stream
app.use(
  morgan("combined", {
    stream: { write: (message: string) => logger.info(message.trim()) },
  }),
);

// ─── Health Check ───────────────────────────────────────

app.get("/", (_req, res) => {
  res.json({
    message: "TrustPod API",
    status: "running",
    version: "0.1.0",
  });
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ─── API Routes ─────────────────────────────────────────

app.use("/api", apiRoutes);

// ─── Global Error Handler ───────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: HttpError, req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof Error) {
    const statusCode = err.status || err.statusCode || 500;

    logger.error({
      name: err.name,
      message: err.message,
      stack: err.stack,
      method: req.method,
      path: req.originalUrl,
    });

    res.status(statusCode).json({
      success: false,
      message: err.message || "Internal Server Error",
      ...(process.env["NODE_ENV"] === "development" && { stack: err.stack }),
    });
  }
});

export default app;

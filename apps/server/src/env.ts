import "dotenv/config";

export const PORT = process.env.PORT || 4000;
export const NODE_ENV = process.env.NODE_ENV || "development";
export const WEB_URL = process.env.WEB_URL || "http://localhost:3000";
export const RESEND_API_KEY = process.env.RESEND_API_KEY;

export const KAFKA_BROKER = process.env.KAFKA_BROKER || "localhost:9092";
export const REDIS_HOST = process.env.REDIS_HOST || "localhost";
export const REDIS_PORT = process.env.REDIS_PORT || "6379";
export const REDIS_USERNAME = process.env.REDIS_USERNAME || "default";
export const REDIS_PASSWORD = process.env.REDIS_PASSWORD || "redis123";

export const CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;
export const CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY;
export const CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET;

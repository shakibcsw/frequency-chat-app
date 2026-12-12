import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma.js";
import { WEB_URL, NODE_ENV } from "../env.js";
import { sendEmail } from "./email.js";
import { SendMailEnum } from "../constants.js";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  baseURL: `http://localhost:${process.env.PORT || 3001}`,
  emailVerification: {
    redirectTo: WEB_URL,
    sendVerificationEmail: async ({ user, url, token }) => {
      void sendEmail(SendMailEnum.VERIFY_EMAIL, {
        to: user.email,
        url,
        token,
        user,
      });
    },
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url, token }) => {
      void sendEmail(SendMailEnum.RESET_PASSWORD, {
        to: user.email,
        url,
        token,
        user,
      });
    },
  },
  socialProviders: {
    google: {
      enabled: !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  account: {
    accountLinking: {
      enabled: true,
    },
  },
  trustedOrigins: [WEB_URL],
});

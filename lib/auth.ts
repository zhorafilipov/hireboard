import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";

import { prisma } from "./prisma";

export const auth = betterAuth({
    appName: "Hireboard",
    baseURL: process.env.ORIGIN || "http://localhost:3000",

    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),

    emailAndPassword: {
        enabled: true,
        requireEmailVerification: false,
    },

    trustedOrigins: [
        process.env.ORIGIN || "http://localhost:3000",
    ],
});
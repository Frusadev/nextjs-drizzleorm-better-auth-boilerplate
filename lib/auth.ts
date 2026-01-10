import { db } from "@/core/db/setup";
import { sendEmail } from "@/core/services/email";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { magicLink } from "better-auth/plugins";
import { LoginEmail as MagicLinkLoginEmail } from "@/components/email-templates/auth/login-magic-link";
import { getEnv } from "./env";
import { VerifyEmail } from "@/components/email-templates/auth/verify-email";
import { eq } from "drizzle-orm";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  socialProviders: {
    google: {
      clientId: getEnv("GOOGLE_CLIENT_ID"),
      clientSecret: getEnv("GOOGLE_CLIENT_SECRET"),
    },
    github: {
      clientId: getEnv("GITHUB_CLIENT_ID"),
      clientSecret: getEnv("GITHUB_CLIENT_SECRET"),
    },
  },
  user: {
    additionalFields: {
      lastName: {
        type: "string",
        required: false,
        input: true,
      },
      handle: {
        type: "string",
        required: false,
        input: true,
      },
      profilePictureUrl: {
        type: "string",
        required: false,
        input: true,
      },
      socialLinks: {
        type: "json",
        required: false,
        input: true,
      },
      birthdate: {
        type: "date",
        required: false,
        input: true,
      },
      gender: {
        type: "string",
        required: false,
        input: true,
      },
      role: {
        type: "string",
        required: true,
        defaultValue: "user",
        input: false,
      },
      plan: {
        type: "string",
        required: true,
        defaultValue: "free",
        input: false,
      },
    },
  },
  baseURL: getEnv("BETTER_AUTH_URL"),
  secret: getEnv("BETTER_AUTH_SECRET"),
  databaseHooks: {
    user: {
      create: {
        // after: async (u) => {
        //   const authorizedEmails = getEnv("AUTHORIZED_EMAILS")
        //     .split(" ")
        //     .map((email) => email.toLowerCase());
        //   if (authorizedEmails.includes(u.email.toLowerCase())) {
        //     await db
        //       .update(user)
        //       .set({
        //         role: "admin",
        //       })
        //       .where(eq(user.email, u.email));
        //   }
        //   await sendEmail({
        //     to: u.email,
        //     subject: "Thank you for using Notesh!",
        //     component: WelcomeEmail,
        //     props: {
        //       name: u.name || "there",
        //     },
        //   });
      },
    },
  },
  plugins: [
    magicLink({
      sendMagicLink: async ({ email, token, url }) => {
        await sendEmail({
          to: email,
          subject: "Sign in to your account",
          component: MagicLinkLoginEmail,
          props: {
            magicLink: url,
            email: email,
            token: token,
          },
        });
      },
    }),
  ],
  emailAndPassword: {
    enabled: true,
  },
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url, token }) => {
      await sendEmail({
        to: user.email,
        subject: "Verify your email",
        component: VerifyEmail,
        props: {
          url,
          email: user.email,
        },
      });
    },
    afterEmailVerification: async (user) => {
      // Send welcome email
    }
  },
});

export type User = typeof auth.$Infer.Session.user;

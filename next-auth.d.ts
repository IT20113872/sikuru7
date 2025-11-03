import NextAuth, { DefaultSession, DefaultUser } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      userType?: string; // or your enum type
      onboardingCompleted: boolean;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    id: string;
    userType?: string; // or your enum
    onboardingCompleted?: boolean;
  }
}

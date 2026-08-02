import { DefaultSession, DefaultUser } from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string;
      organization: string | null;
      bloodGroup: string | null;
      location: string | null;
      phone: string | null;
    } & DefaultSession["user"]
  }

  interface User extends DefaultUser {
    role: string;
    organization: string | null;
    bloodGroup: string | null;
    location: string | null;
    phone: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: string;
    organization: string | null;
    bloodGroup: string | null;
    location: string | null;
    phone: string | null;
  }
}

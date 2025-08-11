/* eslint-disable turbo/no-undeclared-env-vars */
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import prisma from "@repo/db/client";
import z from "zod";
import { JWT } from "next-auth/jwt";
import { Session } from "next-auth";

const credentialsZod = z.object({
    mobilenumber: z.string(),
    password: z.string().min(6).max(25),
})

export const authOptions = {
    pages: {
        signIn: "/signin",
    },
    providers: [
        CredentialsProvider({
            name: "Credentials",  
            credentials: {
                mobilenumber: {label: "Phone Number", type: "text", placeholder: "1234567890"},
                password: {label: "Password", type: "text"},
            },

            async authorize(credentials: Record<"mobilenumber" | "password", string> | undefined): Promise<{id: string, name: string, email: string} | null> {
                if(!credentials) return null;

                const { success } = credentialsZod.safeParse(credentials);
                if(!success) return null;

                const {mobilenumber, password} = credentials;
                const user = await prisma.user.findUnique({
                    where: {
                        number: mobilenumber,
                    }
                });
                if(!user) return null; 
                if (!user.password) return null;
                const passwordValidation = await bcrypt.compare(password, user.password);
                if(!passwordValidation) return null;
                return {
                    id: user.id,
                    name: user.name ?? user.email,
                    email: user.email
                }
            }
        })
    ],
    secret: process.env.NEXTAUTH_SECRET || "",
    callbacks: {
        async session({token, session}: {
            token: JWT,
            session: Session,
        }) {
            if (session?.user && token.sub) {
                session.user.id = token.sub;
            }
            return session;
        },

        async redirect({ url, baseUrl }: { url: string; baseUrl: string }) {
            if (url.startsWith("/")) return `${baseUrl}${url}`;
            try {
                const dest = new URL(url);
                if (dest.origin === baseUrl) return url;
            } catch(err) {
                console.error(err)
            }
            return `${baseUrl}/dashboard`;
        },
    },
}
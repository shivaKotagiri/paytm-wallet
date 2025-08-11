    /* eslint-disable @typescript-eslint/no-explicit-any */
    "use server";

    import prisma from "@repo/db/client";
    import bcrypt from "bcrypt";

    export async function createUser(email: string, name: string, password: string, phoneNumber: string) {
        const existingUser = await prisma.user.findFirst({
            where: {
                OR: [
                    { number: phoneNumber },
                    { email }
                ]
            },
        });

        if (existingUser) {
            return {
            success: false,
            message: "Phone number already in use.",
            };
        }

        try {
            const hashedPassword = await bcrypt.hash(password, 10);

            const user = await prisma.user.create({
                data: {
                    email,
                    number: phoneNumber,
                    password: hashedPassword,
                    name
                },
                select: {
                    email: true,
                    number: true,
                    name: true,
                    id: true
                }
            });


            await prisma.balance.create({
                data: {
                    userId: user.id,
                    amount: 0,
                    locked: 0,
                }
            });

            return { success: true, user };
        } catch (err: any) {
            console.error("Signup Error:", err);
            return { success: false, message: err?.message || "Failed to create user" };
        }
    }
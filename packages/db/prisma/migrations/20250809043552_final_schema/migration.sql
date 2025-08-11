/*
  Warnings:

  - You are about to drop the column `createdAt` on the `User` table. All the data in the column will be lost.
  - You are about to drop the `Bank` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `BankTransaction` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `BankWebhookEvent` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `WithdrawalRequest` table. If the table is not empty, all the data it contains will be lost.
  - Made the column `name` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `number` on table `User` required. This step will fail if there are existing NULL values in that column.
  - Made the column `password` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- CreateEnum
CREATE TYPE "public"."AuthType" AS ENUM ('Gmail', 'Github');

-- DropForeignKey
ALTER TABLE "public"."Balance" DROP CONSTRAINT "Balance_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."BankTransaction" DROP CONSTRAINT "BankTransaction_bankId_fkey";

-- DropForeignKey
ALTER TABLE "public"."BankWebhookEvent" DROP CONSTRAINT "BankWebhookEvent_bankId_fkey";

-- DropForeignKey
ALTER TABLE "public"."OnRampTransaction" DROP CONSTRAINT "OnRampTransaction_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."WithdrawalRequest" DROP CONSTRAINT "WithdrawalRequest_bankTxnId_fkey";

-- DropForeignKey
ALTER TABLE "public"."WithdrawalRequest" DROP CONSTRAINT "WithdrawalRequest_userId_fkey";

-- DropIndex
DROP INDEX "public"."OnRampTransaction_createdAt_idx";

-- DropIndex
DROP INDEX "public"."OnRampTransaction_status_idx";

-- DropIndex
DROP INDEX "public"."OnRampTransaction_userId_idx";

-- DropIndex
DROP INDEX "public"."User_email_idx";

-- AlterTable
ALTER TABLE "public"."Balance" ALTER COLUMN "amount" DROP DEFAULT,
ALTER COLUMN "locked" DROP DEFAULT;

-- AlterTable
ALTER TABLE "public"."OnRampTransaction" ALTER COLUMN "createdAt" DROP DEFAULT;

-- AlterTable
ALTER TABLE "public"."User" DROP COLUMN "createdAt",
ALTER COLUMN "name" SET NOT NULL,
ALTER COLUMN "number" SET NOT NULL,
ALTER COLUMN "password" SET NOT NULL;

-- DropTable
DROP TABLE "public"."Bank";

-- DropTable
DROP TABLE "public"."BankTransaction";

-- DropTable
DROP TABLE "public"."BankWebhookEvent";

-- DropTable
DROP TABLE "public"."WithdrawalRequest";

-- DropEnum
DROP TYPE "public"."BankTxStatus";

-- DropEnum
DROP TYPE "public"."WithdrawalStatus";

-- CreateTable
CREATE TABLE "public"."Merchant" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "auth_type" "public"."AuthType" NOT NULL,

    CONSTRAINT "Merchant_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Merchant_email_key" ON "public"."Merchant"("email");

-- AddForeignKey
ALTER TABLE "public"."OnRampTransaction" ADD CONSTRAINT "OnRampTransaction_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Balance" ADD CONSTRAINT "Balance_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

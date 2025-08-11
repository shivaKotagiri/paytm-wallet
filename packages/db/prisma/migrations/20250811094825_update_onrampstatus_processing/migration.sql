/*
  Warnings:

  - The values [Proccessing] on the enum `OnRampStatus` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "public"."OnRampStatus_new" AS ENUM ('Success', 'Processing', 'Failed');
ALTER TABLE "public"."OnRampTransaction" ALTER COLUMN "status" TYPE "public"."OnRampStatus_new" USING ("status"::text::"public"."OnRampStatus_new");
ALTER TYPE "public"."OnRampStatus" RENAME TO "OnRampStatus_old";
ALTER TYPE "public"."OnRampStatus_new" RENAME TO "OnRampStatus";
DROP TYPE "public"."OnRampStatus_old";
COMMIT;

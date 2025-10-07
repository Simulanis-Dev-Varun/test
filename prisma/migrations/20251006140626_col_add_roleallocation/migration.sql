/*
  Warnings:

  - You are about to drop the column `owner` on the `model` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE `model` DROP COLUMN `owner`;

-- AlterTable
ALTER TABLE `modelallocation` ADD COLUMN `type` ENUM('VIEW', 'EDIT', 'OWNER') NOT NULL DEFAULT 'VIEW';

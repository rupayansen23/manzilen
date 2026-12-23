import { cpSync, mkdirSync } from "node:fs";

mkdirSync("dist/generated", {
    recursive: true,
});

cpSync(
    "src/generated/prisma",
    "dist/generated/prisma",
    {
        recursive: true,
    }
);

console.log("Prisma Client copied successfully to dist/generated/prisma");
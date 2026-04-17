import fs from "fs";
import path from "path";

const postsDirectory = path.join(process.cwd(), "src/content/bloqs");

export function getPostsDirectory(): string {
  return postsDirectory;
}

export function readPostFile(filePath: string): string {
  return fs.readFileSync(filePath, "utf8");
}

export function postFileExists(filePath: string): boolean {
  return fs.existsSync(filePath);
}

export function getPostEntries(basePath: string): fs.Dirent[] {
  return fs.readdirSync(basePath, { withFileTypes: true });
}

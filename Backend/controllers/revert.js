import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";

const readdir = promisify(fs.readdir);
const copyFile = promisify(fs.copyFile);

async function revertRepo(CommitID) {
  const pathRepo = path.resolve(process.cwd(), ".Egit");
  const commitsPath = path.join(pathRepo, "commits");

  try {
    const commitsDir = path.join(commitsPath, CommitID);
    const files = await readdir(commitsDir);
    const parentDir = path.resolve(pathRepo, "..");

    for (const file of files) {
      await copyFile(path.join(commitsDir, file), path.join(parentDir, file));
    }

    console.log("Reverted sucessfully");
  } catch (err) {
    console.error("Error in Reverting file: ", err);
  }
}

export { revertRepo };

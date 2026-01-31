import fs from "node:fs/promises";
import path from "node:path";

async function addRepo(filePath) {
  const pathRepo = path.resolve(process.cwd(), ".Egit");
  const staggingPath = path.join(pathRepo, "stagging");

  try {
    await fs.mkdir(staggingPath, { recursive: true });
    const fileName = path.basename(filePath);
    await fs.copyFile(filePath, path.join(staggingPath, fileName));
    console.log(`File ${fileName} is added to stagging area.`);
  } catch (err) {
    console.error("Error in adding file", err);
  }
}

export { addRepo };

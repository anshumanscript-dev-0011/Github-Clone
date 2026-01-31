import fs from "node:fs/promises";
import path from "node:path";
import { v4 as uuidv4 } from "uuid";

async function commitRepo(message) {
  const pathRepo = path.resolve(process.cwd(), ".Egit");
  const staggingPath = path.join(pathRepo, "stagging");
  const commitPath = path.join(pathRepo, "commits");

  try {
    const commitId = uuidv4();
    const commitDir = path.join(commitPath, commitId);
    await fs.mkdir(commitDir, {
      recursive: true,
    });

    const files = await fs.readdir(staggingPath);
    for (const file of files) {
      await fs.copyFile(
        path.join(staggingPath, file),
        path.join(commitDir, file),
      );
    }

    await fs.writeFile(
      path.join(commitDir, "commit.json"),
      JSON.stringify({
        id: commitId,
        message,
        date: new Date().toISOString(),
      }),
    );

    console.log(`Commit ${commitId} created with message: ${message}`);
  } catch (err) {
    console.error("Error in Committing: ", err);
  }
}

export { commitRepo };

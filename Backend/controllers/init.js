import fs from "node:fs/promises";
import path from "node:path";

async function InitRepo() {
  const pathRepo = path.resolve(process.cwd(), ".Egit");
  const commitRepo = path.join(pathRepo, "commits");

  try {
    await fs.mkdir(pathRepo, { recursive: true });
    await fs.mkdir(commitRepo, { recursive: true });
    await fs.writeFile(
      path.join(pathRepo, "config.json"),
      JSON.stringify("S3 BUCKET"),
    );
    console.log("Repository Initialized");
  } catch (err) {
    console.error("Error in Initializing", err);
  }
}

export { InitRepo };

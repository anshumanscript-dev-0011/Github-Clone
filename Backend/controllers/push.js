import fs from "node:fs/promises";
import path from "node:path";
import "dotenv/config";
import s3 from "../config/aws.config.js";

async function pushRepo() {
  const pathRepo = path.resolve(process.cwd(), ".Egit");
  const commitsPath = path.join(pathRepo, "commits");

  try {
    const commitsDir = await fs.readdir(commitsPath);
    for (const commitDir of commitsDir) {
      const commitPath = path.join(commitsPath, commitDir);
      const files = await fs.readdir(commitPath);
      for (const file of files) {
        const filePath = path.join(commitPath, file);
        const fileContent = await fs.readFile(filePath);
        const params = {
          Bucket: process.env.S3_BUCKET,
          Key: `commits/${commitDir}/${file}`,
          Body: fileContent,
        };
        await s3.upload(params).promise();
      }
    }

    console.log("All commits pushed to S3");
  } catch (err) {
    console.error("Error in pushing: ", err);
  }
}

export { pushRepo };

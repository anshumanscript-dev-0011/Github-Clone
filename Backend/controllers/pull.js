import fs from "node:fs/promises";
import path from "node:path";
import "dotenv/config";
import s3 from "../config/aws.config.js";

async function pullRepo() {
  const pathRepo = path.resolve(process.cwd(), ".Egit");
  const commitsPath = path.join(pathRepo, "commits");

  try {
    const data = await s3
      .listObjectsV2({ Bucket: process.env.S3_BUCKET, Prefix: "commits/" })
      .promise();

    const objects = data.Contents;
    for (const object of objects) {
      const key = object.Key;

      const relativePath = key.replace("commits/", ""); // <hash>/<file>
      const localFilePath = path.join(commitsPath, relativePath);
      const localDir = path.dirname(localFilePath);

      await fs.mkdir(localDir, { recursive: true });

      const params = {
        Bucket: process.env.S3_BUCKET,
        Key: key,
      };

      const fileContent = await s3.getObject(params).promise();
      await fs.writeFile(localFilePath, fileContent.Body);

      console.log("All commits pulled from S3");
    }
  } catch (err) {
    console.error("Error in pulling commits: ", err);
  }
}

export { pullRepo };

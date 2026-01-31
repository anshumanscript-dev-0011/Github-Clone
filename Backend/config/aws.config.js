import AWS from "aws-sdk";

AWS.config.update({ region: "ap-south-1 "});
const s3 = new AWS.S3();

export default s3;
import { MongoClient } from "mongodb";
import "dotenv/config";

export let client;
const URI = `${process.env.MONGO_URI}`;

export async function connectClient() {
  if (!client) {
    client = new MongoClient(URI);
    await client.connect();
  }
}

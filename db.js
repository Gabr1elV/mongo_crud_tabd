import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const client = new MongoClient(process.env.MONGO_URI);

export async function connect() {
  if (!client.topology) {
    await client.connect();
  }
  return client.db(process.env.DB_NAME);
}

export { client };


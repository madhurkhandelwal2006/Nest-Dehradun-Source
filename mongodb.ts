import { MongoClient } from "mongodb";
const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("Please define MONGODB_URI in .env.local");
const options = {};
let client: MongoClient;
let promise: Promise<MongoClient>;
declare global { var _mongoClientPromise: Promise<MongoClient> | undefined; }
if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) { client = new MongoClient(uri, options); global._mongoClientPromise = client.connect(); }
  promise = global._mongoClientPromise;
} else { client = new MongoClient(uri, options); promise = client.connect(); }
export default promise;

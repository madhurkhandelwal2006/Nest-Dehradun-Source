import clientPromise from "./mongodb";
import { Collection, ObjectId } from "mongodb";
import type { Property } from "./types";
export async function properties(): Promise<Collection<Omit<Property,"_id"> & {_id:ObjectId}>> {
  const client = await clientPromise;
  return client.db(process.env.MONGODB_DB || "dehradun_rentals").collection("properties");
}
export function serialize(p: any): Property { return {...p, _id:p._id.toString(), createdAt:p.createdAt?.toISOString?.() || p.createdAt}; }

import { NextResponse } from "next/server";
import { properties } from "@/lib/db";
export async function GET(){try{const c=await properties();await c.estimatedDocumentCount();return NextResponse.json({ok:true})}catch{return NextResponse.json({ok:false},{status:500})}}

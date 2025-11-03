// src/app/api/getMyMatrimonyPosts/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/utils/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ message: "Missing userId" }, { status: 400 });
    }

    // Fetch MatrimonyPosts created by the user
    const myPosts = await prisma.matrimonyPost.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" }, // optional: show latest first
    });

    return NextResponse.json({ posts: myPosts });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/utils/db";

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const postId = searchParams.get("postId");

    if (!postId) {
      return NextResponse.json({ success: false, message: "Missing postId" }, { status: 400 });
    }

    // Optional: check if the post exists
    const existingPost = await prisma.matrimonyPost.findUnique({
      where: { id: postId },
    });

    if (!existingPost) {
      return NextResponse.json({ success: false, message: "Post not found" }, { status: 404 });
    }

    await prisma.matrimonyPost.delete({
      where: { id: postId },
    });

    return NextResponse.json({ success: true, message: "Post deleted successfully" });
  } catch (error) {
    console.error("Failed to delete post:", error);
    return NextResponse.json({ success: false, message: "Internal Server Error" }, { status: 500 });
  }
}

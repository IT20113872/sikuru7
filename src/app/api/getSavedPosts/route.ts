// src/app/api/getSavedPosts/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/utils/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json({ message: "Missing userId" }, { status: 400 });
    }

    // Fetch saved posts with full MatrimonyPost data
    const savedPosts = await prisma.savedPost.findMany({
      where: { userId },
      include: { matrimonyPost: true },
    });

    // Map to the full post objects
    const posts = savedPosts.map((s) => s.matrimonyPost);

    return NextResponse.json({ posts });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}


// // src/app/api/getSavedPosts/route.ts
// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "@/app/utils/db";

// export async function GET(req: NextRequest) {
//   try {
//     const { searchParams } = new URL(req.url);
//     const userId = searchParams.get("userId");

//     if (!userId) {
//       return NextResponse.json({ message: "Missing userId" }, { status: 400 });
//     }

//     // fetch saved posts
//     const savedPosts = await prisma.savedPost.findMany({
//       where: { userId },
//       select: { postId: true }, // ✅ use postId
//     });

//     const savedPostIds = savedPosts.map((p) => p.postId);

//     return NextResponse.json({ savedPostIds });
//   } catch (err) {
//     console.error(err);
//     return NextResponse.json(
//       { message: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }

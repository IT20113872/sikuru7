import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/utils/db";

export async function POST(req: NextRequest) {
  const { userId, postId } = await req.json();

  if (!userId || !postId) {
    return NextResponse.json(
      { message: "Missing userId or postId" },
      { status: 400 }
    );
  }

  try {
    const saved = await prisma.savedPost.create({
      data: {
        userId,   // must exist in User table
        postId,   // must exist in MatrimonyPost table
      },
    });

    return NextResponse.json(saved);
  } catch (err: any) {
    // ignore duplicate saves
    if (err.code === "P2002") {
      return NextResponse.json({ message: "Already saved" }, { status: 200 });
    }
    console.error(err);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const { userId, postId } = await req.json();

  if (!userId || !postId) {
    return NextResponse.json(
      { message: "Missing userId or postId" },
      { status: 400 }
    );
  }

  try {
    await prisma.savedPost.delete({
      where: { userId_postId: { userId, postId } },
    });

    return NextResponse.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}


// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "@/app/utils/db";

// export async function POST(req: NextRequest) {
//   const { userId, postId } = await req.json();

//   if (!userId || !postId) {
//     return NextResponse.json(
//       { message: "Missing userId or postId" },
//       { status: 400 }
//     );
//   }

//   try {
//     const saved = await prisma.savedPost.create({
//       data: {
//         userId,   // must exist in User table
//         postId,   // must exist in MatrimonyPost table
//       },
//     });

//     return NextResponse.json(saved);
//   } catch (err: any) {
//     // ignore duplicate saves
//     if (err.code === "P2002") {
//       return NextResponse.json({ message: "Already saved" }, { status: 200 });
//     }
//     console.error(err);
//     return NextResponse.json(
//       { message: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }

// export async function DELETE(req: NextRequest) {
//   const { userId, postId } = await req.json();

//   if (!userId || !postId) {
//     return NextResponse.json(
//       { message: "Missing userId or postId" },
//       { status: 400 }
//     );
//   }

//   try {
//     await prisma.savedPost.delete({
//       where: { userId_postId: { userId, postId } },
//     });

//     return NextResponse.json({ message: "Deleted" });
//   } catch (err) {
//     console.error(err);
//     return NextResponse.json(
//       { message: "Internal server error" },
//       { status: 500 }
//     );
//   }
// }



// // import { NextRequest, NextResponse } from "next/server";
// // import { prisma } from "@/app/utils/db";
// // import { auth, signOut } from "@/app/utils/auth";
// // import  getServerSession  from "next-auth"; // ✅ Correct import
// // // import { auth } from "@/app/api/auth/[...nextauth]/route"; // <-- your auth.ts export

// // export async function POST(req: NextRequest) {
// //   try {
// //     // Get logged-in user session
// //     const session = await getServerSession(auth);
// //     if (!session?.user?.id) {
// //       return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
// //     }
// //     const userId = session.user.id;

// //     const { postId } = await req.json();
// //     if (!postId) {
// //       return NextResponse.json({ message: "Missing postId" }, { status: 400 });
// //     }

// //     // Ensure the post exists before saving
// //     const postExists = await prisma.matrimonyPost.findUnique({ where: { id: postId } });
// //     if (!postExists) {
// //       return NextResponse.json({ message: "Post not found" }, { status: 404 });
// //     }

// //     // Create saved post
// //     const saved = await prisma.savedPost.create({
// //       data: { userId, postId },
// //     });

// //     return NextResponse.json({ saved });
// //   } catch (err) {
// //     console.error(err);
// //     return NextResponse.json({ message: "Internal server error", error: err }, { status: 500 });
// //   }
// // }



// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "@/app/utils/db";

// export async function POST(req: NextRequest) {
//   const { userId, postId } = await req.json();

//   if (!userId || !postId) {
//     return NextResponse.json({ message: "Missing userId or postId" }, { status: 400 });
//   }

//   try {
//     const saved = await prisma.savedPost.create({
//       data: { userId, postId },
//     });

//     return NextResponse.json(saved);
//   } catch (err: any) {
//     // Ignore duplicate save
//     if (err.code === "P2002") {
//       return NextResponse.json({ message: "Already saved" }, { status: 200 });
//     }
//     console.error(err);
//     return NextResponse.json({ message: "Internal server error" }, { status: 500 });
//   }
// }

// export async function DELETE(req: NextRequest) {
//   const { userId, postId } = await req.json();

//   if (!userId || !postId) {
//     return NextResponse.json({ message: "Missing userId or postId" }, { status: 400 });
//   }

//   try {
//     await prisma.savedPost.delete({
//       where: { userId_postId: { userId, postId } },
//     });

//     return NextResponse.json({ message: "Deleted" });
//   } catch (err) {
//     console.error(err);
//     return NextResponse.json({ message: "Internal server error" }, { status: 500 });
//   }
// }

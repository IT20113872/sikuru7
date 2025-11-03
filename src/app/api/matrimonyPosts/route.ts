// // // import { NextResponse } from "next/server";
// // // import { prisma } from "@/app/utils/db";

// // // export async function GET(req: Request) {
// // //   const { searchParams } = new URL(req.url);

// // //   const page = Number(searchParams.get("page") || "1");
// // //   const limit = Number(searchParams.get("limit") || "12");
// // //   const skip = (page - 1) * limit;

// // //   // Filters
// // //   const gender = searchParams.get("gender");
// // //   const district = searchParams.get("district");
// // //   const minAge = searchParams.get("minAge");
// // //   const maxAge = searchParams.get("maxAge");
// // //   const religion = searchParams.get("religion");

// // //   const filters: any = { isApproved: true };
// // //   if (gender) filters.gender = gender;
// // //   if (district) filters.district = { contains: district, mode: "insensitive" };
// // //   if (religion) filters.religion = { contains: religion, mode: "insensitive" };
// // //   if (minAge) filters.age = { ...filters.age, gte: Number(minAge) };
// // //   if (maxAge) filters.age = { ...filters.age, lte: Number(maxAge) };

// // //   const [posts, total] = await Promise.all([
// // //     prisma.matrimonyPost.findMany({
// // //       where: filters,
// // //       orderBy: { createdAt: "desc" },
// // //       skip,
// // //       take: limit,
// // //     }),
// // //     prisma.matrimonyPost.count({ where: filters }),
// // //   ]);


// // //   // Attach a readable createdAt field
// // //   const postsWithDates = posts.map((post) => ({
// // //     ...post,
// // //     publishedAt: post.createdAt.toISOString(), // raw ISO
// // //     publishedDate: post.createdAt.toLocaleDateString("en-LK", {
// // //       year: "numeric",
// // //       month: "short",
// // //       day: "numeric",
// // //     }), // human-readable
// // //   }));



// // //   return NextResponse.json({ posts:postsWithDates, total, page, limit });
// // // }


// // import { NextResponse } from "next/server";
// // import { prisma } from "@/app/utils/db";

// // export async function GET(req: Request) {
// //   const { searchParams } = new URL(req.url);

// //   const page = Number(searchParams.get("page") || "1");
// //   const limit = Number(searchParams.get("limit") || "12");
// //   const skip = (page - 1) * limit;

// //   // Filters
// //   const gender = searchParams.get("gender");
// //   const district = searchParams.get("district");
// //   const minAge = searchParams.get("minAge");
// //   const maxAge = searchParams.get("maxAge");
// //   const religion = searchParams.get("religion");

// //   const filters: any = { isApproved: true };
// //   if (gender) filters.gender = gender;
// //   if (district) filters.district = { contains: district, mode: "insensitive" };
// //   if (religion) filters.religion = { contains: religion, mode: "insensitive" };
// //   if (minAge) filters.age = { ...filters.age, gte: Number(minAge) };
// //   if (maxAge) filters.age = { ...filters.age, lte: Number(maxAge) };

// //   const [posts, total] = await Promise.all([
// //     prisma.matrimonyPost.findMany({
// //       where: filters,
// //       orderBy: { createdAt: "desc" },
// //       skip,
// //       take: limit,
// //     }),
// //     prisma.matrimonyPost.count({ where: filters }),
// //   ]);

// //   // return raw createdAt
// //   return NextResponse.json({ posts, total, page, limit });
// // }

// // Show results on results page
// import { NextResponse } from "next/server";
// import { prisma } from "@/app/utils/db";

// export async function GET(req: Request) {
//   const { searchParams } = new URL(req.url);

//   const page = Number(searchParams.get("page") || "1");
//   const limit = Number(searchParams.get("limit") || "12");
//   const skip = (page - 1) * limit;

//   // Filters
//   const gender = searchParams.get("gender");
//   const religion = searchParams.get("religion");
//   const ethnicity = searchParams.get("ethnicity");
//   const caste = searchParams.get("caste");
//   const minAge = searchParams.get("minAge");
//   const maxAge = searchParams.get("maxAge");
//   const district = searchParams.get("district");

//   const filters: any = { isApproved: true };

//   if (gender) filters.gender = gender;
//   if (religion)
//     filters.religion = { contains: religion, mode: "insensitive" };
//   if (ethnicity)
//     filters.ethnicity = { contains: ethnicity, mode: "insensitive" };
//   if (caste) filters.caste = { contains: caste, mode: "insensitive" };
//   if (district)
//     filters.district = { contains: district, mode: "insensitive" };

//   if (minAge) filters.age = { ...filters.age, gte: Number(minAge) };
//   if (maxAge) filters.age = { ...filters.age, lte: Number(maxAge) };

//   const [posts, total] = await Promise.all([
//     prisma.matrimonyPost.findMany({
//       where: filters,
//       orderBy: { createdAt: "desc" },
//       skip,
//       take: limit,
//     }),
//     prisma.matrimonyPost.count({ where: filters }),
//   ]);

//   // return raw createdAt
//   return NextResponse.json({ posts, total, page, limit });
// }

import { NextResponse } from "next/server";
import { prisma } from "@/app/utils/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const page = Number(searchParams.get("page") || "1");
  const limit = Number(searchParams.get("limit") || "12");
  const skip = (page - 1) * limit;

  // Filters
  const gender = searchParams.get("gender");
  const religion = searchParams.get("religion");
  const ethnicity = searchParams.get("ethnicity");
  const caste = searchParams.get("caste");
  const minAge = searchParams.get("minAge");
  const maxAge = searchParams.get("maxAge");
  const district = searchParams.get("district");
  const refId = searchParams.get("refId"); // New

  const filters: any = { isApproved: true };

  if (gender) filters.gender = gender;
  if (religion) filters.religion = { contains: religion, mode: "insensitive" };
  if (ethnicity) filters.ethnicity = { contains: ethnicity, mode: "insensitive" };
  if (caste) filters.caste = { contains: caste, mode: "insensitive" };
  if (district) filters.district = { contains: district, mode: "insensitive" };
  if (minAge) filters.age = { ...filters.age, gte: Number(minAge) };
  if (maxAge) filters.age = { ...filters.age, lte: Number(maxAge) };
  if (refId) filters.refId = Number(refId); // Filter by Ref ID

  const [posts, total] = await Promise.all([
    prisma.matrimonyPost.findMany({
      where: filters,
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.matrimonyPost.count({ where: filters }),
  ]);

  return NextResponse.json({ posts, total, page, limit });
}

// src/app/api/matrimony-posts/route.ts
import { prisma } from "@/app/utils/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      fullName,
      gender,
      religion,
      ethnicity,
      caste,
      age,
      district,
      description,
      userId,
      email,
    } = body;

    // Validate required fields
    if (!userId || !gender || !religion || !ethnicity || !age || !district || !description) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Create matrimony post
    const post = await prisma.matrimonyPost.create({
      data: {
        fullName,
        gender,
        religion,
        ethnicity,
        caste,
        age: Number(age),
        district,
        description,
        userId,
        email, // save email from session
        isApproved: false, // default: not approved
        paymentStatus: "PENDING", // default: pending
      },
    });

    return NextResponse.json(post);
  } catch (err) {
    console.error("Error creating matrimony post:", err);
    return NextResponse.json(
      { error: "Failed to create matrimony post" },
      { status: 500 }
    );
  }
}

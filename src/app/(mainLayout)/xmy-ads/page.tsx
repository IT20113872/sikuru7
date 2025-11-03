"use client";

import { useEffect, useState } from "react";

type MatrimonyPost = {
  id: string;
  fullName?: string;
  gender: string;
  religion: string;
  ethnicity: string;
  caste?: string;
  age: number;
  district: string;
  description: string;
  isApproved: boolean;
  paymentStatus: string;
  createdAt: string;
};

export default function MyAdsPage({ userId }: { userId: string }) {
  const [posts, setPosts] = useState<MatrimonyPost[]>([]);

  useEffect(() => {
    async function fetchPosts() {
      const res = await fetch(`/api/getMyMatrimonyPosts?userId=${userId}`);
      const data = await res.json();
      setPosts(data.posts);
    }

    if (userId) fetchPosts();
  }, [userId]);

  return (
    <div>
      <h1>My Matrimony Posts</h1>
      {posts.length === 0 && <p>No posts found.</p>}
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <h2>{post.fullName || "Unnamed"}</h2>
            <p>{post.description}</p>
            <p>
              {post.age} years | {post.gender} | {post.religion} | {post.ethnicity}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

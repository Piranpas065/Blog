import { cacheLife } from "next/cache";
import type { Post, PostsResponse, User, CommentsResponse } from "../lib/types";

const BASE_URL = "https://dummyjson.com";

export async function getPosts(limit = 10, skip = 0): Promise<PostsResponse> {
  "use cache";
  cacheLife("minutes");
  console.log(`Fetching posts: limit=${limit}, skip=${skip}`);

  const res = await fetch(`${BASE_URL}/posts?limit=${limit}&skip=${skip}`);

  if (!res.ok) {
    throw new Error(`Failed to fetch posts: ${res.status}`);
  }

  return res.json();
}

export async function getPost(id: string): Promise<Post | null> {
  "use cache";
  cacheLife("minutes");

  console.log(`Fetching post: ${id}`);

  const res = await fetch(`${BASE_URL}/posts/${id}`);

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch post ${id}: ${res.status}`);
  }

  return res.json();
}

export async function getComments(postId: string): Promise<CommentsResponse> {
  "use cache";
  cacheLife("minutes");

  const res = await fetch(`${BASE_URL}/posts/${postId}/comments`);

  if (res.status === 404) {
    return { comments: [], total: 0, skip: 0, limit: 0 };  
  }

  if (!res.ok) {
    throw new Error(
      `Failed to fetch comments for post ${postId}: ${res.status}`,
    );
  }

  return res.json();
}

export async function getUser(id: string): Promise<User | null> {
  "use cache";
  cacheLife("minutes");
  console.log(`Fetching user: ${id}`);

  const res = await fetch(`${BASE_URL}/users/${id}`);
  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error(`Failed to fetch user ${id}: ${res.status}`);
  }
  return res.json();
}

export async function getPostsByUser(userId: string): Promise<PostsResponse> {
  "use cache";
  cacheLife("minutes");
  console.log(`Fetching posts by user: ${userId}`);

  const res = await fetch(`${BASE_URL}/posts/user/${userId}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch posts for user ${userId}: ${res.status}`);
  }
  return res.json();
}

export async function searchPosts(q: string): Promise<PostsResponse> {
  "use cache";
  cacheLife("minutes");
  console.log(`Searching posts: q=${q}`);

  const res = await fetch(
    `${BASE_URL}/posts/search?q=${encodeURIComponent(q)}`
  );
  if (!res.ok) {
    throw new Error(`Failed to search posts: ${res.status}`);
  }
  return res.json();
}
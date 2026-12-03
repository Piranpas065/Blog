import PostCard from "@/components/PostCard";
import { getPosts } from "@/lib/api";
import Link from "next/link";

export default async function HomePage() {
  const { posts } = await getPosts(5);

  return (
    <div>
      <h1 className="text-2xl font-bold">Latest Posts</h1>
      <p className="text-gray-400 mb-6">Here are the latest posts from our blog.</p>
      <ul className="space-y-4">
        {posts.map((post) => (
          <li key={post.id}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>

      <Link href="/posts" className="inline-block mt-6 hover:underline">View all posts →</Link>
    </div>
  );
}

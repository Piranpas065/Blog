import Link from "next/link";
import Card from "@/components/Card";
import type { Post } from "@/lib/types";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Card>
      <Link href={`/posts/${post.id}`}>
        <h2 className="text-lg font-semibold hover:underline">{post.title}</h2>
      </Link>

      <p className="text-gray-400 mt-1">{post.body.slice(0, 100)}...</p>

      <div className="flex gap-2 mt-3">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="bg-gray-800 text-gray-300 rounded-full px-2 py-0.5 text-xs"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-4 mt-2 text-sm text-gray-400">
        <span>Likes: {post.reactions.likes}</span>
        <span>Dislikes: {post.reactions.dislikes}</span>
        <span>Views: {post.views}</span>
      </div>
    </Card>
  );
}

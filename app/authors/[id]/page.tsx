import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getUser, getPostsByUser } from "@/lib/api";
import PostCard from "@/components/PostCard";

type Props = {
  params: Promise<{ id: string }>;
};
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  if (!Number.isInteger(Number(id))) {
    return { title: "Author not found" };
  }

  const user = await getUser(id);
  if (!user) {
    return { title: "Author not found" };
  }

  return {
    title: `${user.firstName} ${user.lastName}`,
    description: `Posts by @${user.username}`,
  };
}

export default async function AuthorPage({ params }: Props) {
  const { id } = await params;

  if (!Number.isInteger(Number(id))) {
    notFound();
  }

  // User + posts PARALLEL: rendukkum id mattum podhum
  const [author, authorPosts] = await Promise.all([
    getUser(id),
    getPostsByUser(id),
  ]);

  if (!author) {
    notFound();
  }

  return (
    <div>
      <Link href="/posts" className="text-gray-400 hover:underline">
        ← Back to posts
      </Link>

      <h1 className="text-3xl font-bold mt-4">
        {author.firstName} {author.lastName}
      </h1>
      <p className="text-gray-400 mt-2">@{author.username}</p>

      <h2 className="text-xl font-bold mt-10 mb-4">
        Posts ({authorPosts.total})
      </h2>

      {authorPosts.total === 0 ? (
        <p className="text-gray-400">No posts yet.</p>
      ) : (
        <ul className="space-y-4">
          {authorPosts.posts.map((post) => (
            <li key={post.id}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
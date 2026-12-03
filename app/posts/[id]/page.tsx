import { notFound } from "next/navigation";
import Link from "next/link";
import { getPost, getComments, getUser } from "@/lib/api";
import Card from "@/components/Card";
import LikeButton from "@/components/LikeButton";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    return { title: "Post not found" };
  }

  return {
    title: post.title,
    description: post.body.slice(0, 160),
  };
}

export default async function PostPage({ params }: Props) {
  const { id } = await params;

  if (!Number.isInteger(Number(id))) {
    notFound();
  }

  // 1. Post + comments PARALLEL (rendukkum id podhum)
  const [post, commentsData] = await Promise.all([
    getPost(id),
    getComments(id),
  ]);

  // 2. Post illanaa 404
  if (!post) {
    notFound();
  }

  // 3. Author SEQUENTIAL (post.userId venum)
  const author = await getUser(String(post.userId));

  if (!author) {
    notFound();
  }

  return (
    <article>
      <Link href="/posts" className="text-gray-400 hover:underline">
        ← Back to posts
      </Link>
      
      <h1 className="text-3xl font-bold mt-4">{post.title}</h1>
      By{" "}
      <Link href={`/authors/${post.userId}`} className="hover:underline">
        {author.firstName} {author.lastName}
      </Link>{" "}
      (@{author.username})
      
      <p className="mt-6">{post.body}</p>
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
      <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
        <LikeButton initialLikes={post.reactions.likes} />
        <span>Dislikes: {post.reactions.dislikes}</span>
        <span>Views: {post.views}</span>
      </div>
      <section>
        <h2 className="text-xl font-bold mt-10 mb-4">
          Comments ({commentsData.total})
        </h2>

        {commentsData.total === 0 ? (
          <p className="text-gray-400">No comments yet.</p>
        ) : (
          <ul className="space-y-3">
            {commentsData.comments.map((comment) => (
              <li key={comment.id}>
                <Card>
                  <p className="font-semibold">{comment.user.fullName}</p>
                  <p className="text-gray-400 mt-1">{comment.body}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    👍 {comment.likes}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  );
}

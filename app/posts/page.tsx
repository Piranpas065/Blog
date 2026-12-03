import { notFound } from "next/navigation";
import { getPosts } from "@/lib/api";
import PostCard from "@/components/PostCard";
import Pagination from "@/components/Pagination";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Posts",
  description: "Browse all blog posts",
};

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const PER_PAGE = 10;

export default async function PostsPage({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;

  // 1. Array-aa irundhaa first value, illanaa string/undefined
  const raw = Array.isArray(pageParam) ? pageParam[0] : pageParam;

  // 2. Illanaa page 1
  const page = Number(raw ?? "1");

  // 3. Validate: integer, 1 or more
  if (!Number.isInteger(page) || page < 1) {
    notFound();
  }

  const { posts, total } = await getPosts(PER_PAGE, (page - 1) * PER_PAGE);
  const totalPages = Math.ceil(total / PER_PAGE);

  // 4. Romba perusaana page (page=999)
  if (page > totalPages) {
    notFound();
  }
  
  return (
    <div>
    
      <h1 className="text-2xl font-bold">All Posts</h1>
      <p className="text-gray-400 mb-6">{total} posts</p>
      <ul className="space-y-4">
        <Pagination page={page} totalPages={totalPages} />
        {posts.map((post) => (
          <li key={post.id}>
            <PostCard post={post} />
          </li>
        ))}
      </ul>
    </div>
  );
}

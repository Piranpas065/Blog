import { searchPosts } from "@/lib/api";
import PostCard from "@/components/PostCard";
import type { Post } from "@/lib/types";
import Form from "next/form";
import { Metadata } from "next";

type Props = {
  searchParams: Promise<{ q?: string | string[] }>;
};

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { q: qParam } = await searchParams;
  const q = (Array.isArray(qParam) ? qParam[0] : (qParam ?? "")).trim();

  if (!q) {
    return { title: "Search Posts", description: "Search for blog posts" };
  }

  return { title: `Search: ${q}`, description: `Results for "${q}"` };
}

export default async function SearchPage({ searchParams }: Props) {
  const { q: qParam } = await searchParams;
  const q = (Array.isArray(qParam) ? qParam[0] : (qParam ?? "")).trim();

  let results: Post[] = [];
  if (q) {
    const data = await searchPosts(q);
    results = data.posts;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Search Posts</h1>

      {/* Search Form */}
      <Form action="/search" className="flex gap-2 mt-4">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search posts..."
          className="flex-1 px-3 py-2 bg-gray-900 border border-gray-700 rounded"
        />

        <button className="px-4 py-2 bg-white text-black rounded hover:bg-gray-200">
          Search
        </button>
      </Form>

      {/* Results */}
      <div className="mt-6">
        {!q ? (
          <p className="text-gray-400">Type something to search.</p>
        ) : results.length === 0 ? (
          <p className="text-gray-400">No posts found for &ldquo;{q}&rdquo;.</p>
        ) : (
          <>
            <p className="text-gray-400 mb-4">
              {results.length} results for &ldquo;{q}&rdquo;
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

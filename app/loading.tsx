import PostCardSkeleton from "@/components/PostCardSkeleton";

export default function Loading() {          // capital L
  return (
    <div>
      <h1 className="text-2xl font-bold">Latest Posts</h1>
      <ul className="space-y-4 mt-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <li key={i}>
            <PostCardSkeleton />
          </li>
        ))}
      </ul>
    </div>
  );
}
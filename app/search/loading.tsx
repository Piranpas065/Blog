import PostCardSkeleton from "@/components/PostCardSkeleton";

export default function SearchLoading() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Search Posts</h1>

      {/* Search Form Skeleton */}
      <div className="flex gap-2 mt-4">
        <div className="h-12 flex-1 bg-gray-800 rounded animate-pulse" />

        <div className="h-12 w-24 bg-gray-800 rounded animate-pulse" />
      </div>

      {/* Posts Loading Skeleton */}
      <ul className="space-y-4 mt-6">
        {[1, 2, 3].map((item) => (
          <li key={item}>
            <PostCardSkeleton />
          </li>
        ))}
      </ul>
    </div>
  );
}

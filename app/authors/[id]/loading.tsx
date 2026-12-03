import PostCardSkeleton from "@/components/PostCardSkeleton";

export default function Loading() {
  return (
    <div className="animate-pulse">
      {/* Back Link Skeleton */}
      <div className="h-4 w-28 bg-gray-800 rounded"></div>

      {/* Author Name Skeleton */}
      <div className="h-9 w-48 mt-4 bg-gray-800 rounded"></div>

      {/* Username Skeleton */}
      <div className="h-4 w-24 mt-2 bg-gray-800 rounded"></div>

      {/* Posts Heading Skeleton */}
      <div className="h-6 w-28 mt-10 mb-4 bg-gray-800 rounded"></div>

      {/* Posts List Skeleton */}
      <ul className="space-y-4">
        {Array.from({ length: 2 }).map((_, i) => (
          <li key={i}>
            <PostCardSkeleton />
          </li>
        ))}
      </ul>
    </div>
  );
}

import PostCardSkeleton from "@/components/PostCardSkeleton";

export default function Loading() {
  return (
    <div>
     <h1 className="text-2xl font-bold">All Posts</h1>
     
      {/* Total count-ku badhila oru small skeleton bar */}
      <div className="h-5 w-24 bg-gray-800 rounded animate-pulse mt-2 mb-6" />
      <ul className="space-y-4">
        {Array.from({ length: 10 }).map((_, i) => (
          <li key={i}>
            <PostCardSkeleton />
          </li>
        ))}
      </ul>
    </div>
  );
}

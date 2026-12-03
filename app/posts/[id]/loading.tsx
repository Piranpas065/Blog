import Card from "@/components/Card";

export default function Loading() {
  return (
    <article className="animate-pulse">
      {/* ← Back to posts */}
      <div className="h-4 w-28 bg-gray-800 rounded" />

      {/* h1 title (text-3xl mt-4) */}
      <div className="h-9 w-3/4 bg-gray-800 rounded mt-4" />

      {/* By author (mt-2) */}
      <div className="h-4 w-48 bg-gray-800 rounded mt-2" />

      {/* Body (mt-6): 4 lines, different widths */}
      <div className="mt-6 space-y-2">
        <div className="h-4 w-full bg-gray-800 rounded" />
        <div className="h-4 w-full bg-gray-800 rounded" />
        <div className="h-4 w-11/12 bg-gray-800 rounded" />
        <div className="h-4 w-2/3 bg-gray-800 rounded" />
      </div>

      {/* Tags pills (mt-3) */}
      <div className="flex gap-2 mt-3">
        <div className="h-5 w-14 bg-gray-800 rounded-full" />
        <div className="h-5 w-16 bg-gray-800 rounded-full" />
        <div className="h-5 w-12 bg-gray-800 rounded-full" />
      </div>

      {/* Likes / Dislikes / Views (mt-2) */}
      <div className="h-4 w-56 bg-gray-800 rounded mt-2" />

      {/* Comments heading (mt-10 mb-4) */}
      <div className="h-6 w-40 bg-gray-800 rounded mt-10 mb-4" />

      {/* 3 comment cards */}
      <ul className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <li key={i}>
            <Card>
              <div className="h-4 w-32 bg-gray-800 rounded" />
              <div className="h-4 w-full bg-gray-800 rounded mt-2" />
              <div className="h-3 w-10 bg-gray-800 rounded mt-3" />
            </Card>
          </li>
        ))}
      </ul>
    </article>
  );
}
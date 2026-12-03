import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h2 className="text-xl font-bold">Post not found</h2>
      <p className="text-gray-400 mt-2">Sorry, that post doesn&apos;t exist.</p>

      <Link href="/posts" className="block mt-4 text-gray-400 hover:underline">
        ← Back to posts
      </Link>
    </div>
  );
}

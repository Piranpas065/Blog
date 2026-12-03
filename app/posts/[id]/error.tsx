"use client";

import Link from "next/link";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: Props) {
  return (
    <div>
      <h2 className="text-xl font-bold">Something went wrong</h2>
      <p className="text-gray-400 mt-2">{error.message}</p>

      <button
        onClick={reset}
        className="mt-4 px-4 py-2 bg-white text-black rounded hover:bg-gray-200"
      >
        Try again
      </button>

      <Link href="/posts" className="block mt-4 text-gray-400 hover:underline">
        ← Back to posts
      </Link>
    </div>
  );
}
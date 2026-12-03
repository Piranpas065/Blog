import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="text-gray-400 mt-2">This page could not be found.</p>

      <Link href="/" className="inline-block mt-6 hover:underline">
        Go home →
      </Link>
    </div>
  );
}
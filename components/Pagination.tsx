import Link from "next/link";

type Props = {
  page: number;
  totalPages: number;
};

export default function Pagination({ page, totalPages }: Props) {
  return (
    <div className="flex items-center justify-between mt-8">
      {page > 1 ? (
        <Link href={`/posts?page=${page - 1}`} className="hover:underline">
          ← Previous
        </Link>
      ) : (
        <span className="text-gray-600 cursor-not-allowed">Previous</span>
      )}

      <span className="text-gray-400">
        Page {page} of {totalPages}
      </span>

      {page < totalPages ? (
        <Link href={`/posts?page=${page + 1}`} className="hover:underline">
          Next →
        </Link>
      ) : (
        <span className="text-gray-600 cursor-not-allowed">Next</span>
      )}
    </div>
  );
}

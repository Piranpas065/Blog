import Card from "@/components/Card";

export default function PostCardSkeleton() {
  return (
    <Card>
      <div className="animate-pulse">
        <div className="h-5 bg-gray-800 rounded w-2/3" />
        <div className="h-4 bg-gray-800 rounded w-full mt-3" />
        <div className="h-4 bg-gray-800 rounded w-5/6 mt-2" />
        <div className="flex gap-2 mt-4">
          <div className="h-5 w-14 bg-gray-800 rounded-full" />
          <div className="h-5 w-16 bg-gray-800 rounded-full" />
          <div className="h-5 w-12 bg-gray-800 rounded-full" />
        </div>
      </div>
    </Card>
  );
}
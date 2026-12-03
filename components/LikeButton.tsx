"use client";

import { useState } from "react";

type Props = {
  initialLikes: number;
};

export default function LikeButton({ initialLikes }: Props) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);

  function handleClick() {
    if (liked) {
      setLikes(likes - 1);
      setLiked(false);
    } else {
      setLikes(likes + 1);
      setLiked(true);
    }
  }

  return (
    <button
      onClick={handleClick}
      className="mt-2 px-3 py-1 border border-gray-700 rounded hover:border-gray-500"
    >
      {liked ? "❤️" : "🤍"} {likes}
    </button>
  );
}
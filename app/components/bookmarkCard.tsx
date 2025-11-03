"use client";
import Link from "next/link";
import React from "react";
import { BiBookmark } from "react-icons/bi";

interface BookmarkCardProps {
  title: string;
  description: string;
  category: string;
  href: string;
}

const BookmarkCard: React.FC<BookmarkCardProps> = ({
  title,
  description,
  category,
  href,
}) => {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between w-full hover:bg-[#07127726] transition-colors p-4 px-4 sm:px-12 text-gray-400 hover:text-white"
    >
      {/* LEFT SIDE */}
      <div className="flex items-center gap-3">
        <BiBookmark size={20} className="text-blue-400 self-start flex-shrink-0" />
        <div>
          <h2 className="font-semibold text-[13px] text-white hover:text-blue-500">
            {title}
          </h2>
          <p className="text-xs text-gray-500">{description}</p>
        </div>
      </div>

      {/* RIGHT SIDE - CATEGORY */}
      <span className="text-xs px-2 py-[2px] rounded-md text-gray-400 hover:text-white transition-colors">
        {category}
      </span>
    </Link>
  );
};

export default BookmarkCard;

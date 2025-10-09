import Link from "next/link";
import React from "react";
import { FaBookmark } from "react-icons/fa";

const BookmarkCard = () => {
  return (
    <Link
      href="/branding"
      className="flex items-center justify-between w-full hover:bg-[#07127726] transition-colors p-3 px-12 text-gray-400 hover:text-white"
    >
      
      <div className="flex items-center gap-3">
        <FaBookmark size={15} className="text-blue-400" />
        <span>
          <h2 className="font-semibold text-sm hover:text-blue-500 text-white">Shaper v2</h2>
          <p className="text-xs text-gray-500">
            Generative Design Tool for UI Interfaces.
          </p>
        </span>
      </div>
      <span className="text-xs px-2 py-[2px] rounded-md  text-gray-400 hover:text-white transition-colors">
        Branding
      </span>
    </Link>
  );
};

export default BookmarkCard;

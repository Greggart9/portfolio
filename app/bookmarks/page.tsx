import React from "react";
import BookmarkCard from "../components/bookmarkCard";
import bookmarkData from "../data/bookmarkData";

const Bookmarks = () => {
  return (
    <div className="min-h-screen pb-12 bg-[#0a0f1c] flex flex-col gap-4">
      <div>
        <h1 className=" text-lg md:text-2xl font-bold text-white px-12 pt-12">Bookmarks</h1>
        <p className="text-gray-400 text-sm md:text-base px-12">
          I enjoy browsing miscellaneous content on the internet that I believe would also appeal to my followers.
        </p>
      </div>

      <div className="">
        {bookmarkData.map((item) => (
          <BookmarkCard  key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
};

export default Bookmarks;

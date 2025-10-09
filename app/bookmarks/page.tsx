import React from "react";
import BookmarkCard from "../components/bookmarkCard";

const Bookmarks = () => {
  return (
    <div className="min-h-screen bg-[#0a0f1c]  flex flex-col gap-4">

        <div>
        <h1 className="text-2xl font-bold text-white px-12 pt-12">Bookmarks</h1>
        <p className="text-gray-400 px-12">AI enjoy browsing miscellaneous content on the internet that I believe would also appeal to my followers.</p>
            
        </div>
      <BookmarkCard />
      <BookmarkCard />
      <BookmarkCard />
      <BookmarkCard />
      <BookmarkCard />
      <BookmarkCard />
      <BookmarkCard />
      <BookmarkCard />
      <BookmarkCard />
      <BookmarkCard />
      <BookmarkCard />
      <BookmarkCard />
      <BookmarkCard />
      <BookmarkCard />
      <BookmarkCard />
    </div>
  );
};

export default Bookmarks;

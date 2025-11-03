"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { Heart, Eye, MapPin, Cake, Book, Briefcase, Ruler, Mail, Phone } from "lucide-react";

type Post = {
  id: string;
  refId: string;
  fullName: string;
  description: string;
  age: string;
  caste: string;
  religion: string;
  district: string;
  occupation: string;
  email: string;
  phone: string;
  height: string;
  createdAt: string;
  avatar?: string;
  gender?: string;
  isAnonymous?: boolean;
};

const hashStringToNumber = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
};

const calculateFakeViews = (postId: string, createdAt: string | undefined) => {
  if (!postId) return 0;

  const idHash = hashStringToNumber(postId);
  const publishedDate = createdAt ? new Date(createdAt) : new Date();
  if (isNaN(publishedDate.getTime())) return 0;

  const now = new Date();
  const diffMs = now.getTime() - publishedDate.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  const base = 200 + (idHash % 800);
  const perDay = 20 + (idHash % 15);
  const perHour = 1 + (idHash % 3);

  return base + diffDays * perDay + diffHours * perHour;
};

const truncateText = (text: string, maxLength: number) => {
  if (!text) return "";
  if (text.length <= maxLength) return text;
  const sliced = text.slice(0, maxLength);
  return sliced.slice(0, sliced.lastIndexOf(" ")) + "...";
};

const timeAgo = (dateString: string) => {
  if (!dateString) return "just now";
  const date = new Date(dateString);
  const now = new Date();
  const diffSec = Math.floor((now.getTime() - date.getTime()) / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);
  if (diffSec < 60) return `${diffSec}s ago`;
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay < 7) return `${diffDay} day${diffDay > 1 ? "s" : ""} ago`;
  return date.toLocaleDateString("en-LK", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export default function FavoritesPage() {
  const { data: session } = useSession();
  const userId = session?.user?.id;
  const [savedPosts, setSavedPosts] = useState<Post[]>([]);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  useEffect(() => {
    if (!userId) return;

    fetch(`/api/getSavedPosts?userId=${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setSavedPosts(data.posts || []);
      })
      .catch((err) => {
        console.error("Failed to fetch saved posts", err);
      });
  }, [userId]);

  useEffect(() => {
    const handlePopState = () => setSelectedPost(null);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const openPopup = (post: Post) => {
    setSelectedPost(post);
    window.history.pushState({ popup: true }, "");
  };

  const closePopup = () => {
    setSelectedPost(null);
    if (window.history.state?.popup) window.history.back();
  };

  const handleRemove = async (postId: string) => {
    if (!userId) {
      alert("You must be logged in to remove posts.");
      return;
    }

    try {
      const res = await fetch("/api/savePost", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, postId }),
      });

      if (!res.ok) throw new Error("Failed to remove from favorites");

      setSavedPosts((prev) => prev.filter((post) => post.id !== postId));
    } catch (err) {
      console.error(err);
      alert("Failed to remove from favorites. Try again.");
    }
  };

  if (!userId) {
    return (
      <p className="text-center mt-10 text-gray-500 dark:text-gray-400 text-lg">
        Please log in to view favorites.
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 font-sans p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-6">
        Your Favorites
      </h1>

      {savedPosts.length === 0 && (
        <p className="text-center text-gray-500 dark:text-gray-400 text-lg">
          You have no saved posts.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
        {savedPosts.map((post) => (
          <div
            key={post.id}
            className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden flex flex-col min-h-[400px]"
          >
            <div className="absolute top-4 right-4 flex items-center gap-3 bg-white dark:bg-gray-900 bg-opacity-95 dark:bg-opacity-95 px-4 py-2 rounded-lg shadow-md border border-gray-300 dark:border-gray-600 text-sm text-gray-800 dark:text-gray-100 font-medium">
              <p className="font-bold">Ref No: {post.refId} |</p>
              <Eye className="w-5 h-5 text-blue-500" />
              <span>{calculateFakeViews(post.id, post.createdAt).toLocaleString()}</span>
            </div>

            <div className="p-6 flex flex-col h-full">
              <div className="flex items-center gap-5 mt-6">
                <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-3 border-gray-300 dark:border-gray-600">
                  <img
                    src={
                      post.avatar ||
                      (post.gender?.trim().toLowerCase() === "female"
                        ? "/female1.png"
                        : "/male1.png")
                    }
                    alt={`${post.fullName || "User"}'s avatar`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-extrabold text-gray-900 dark:text-white truncate">
                    {post.fullName || "Unknown"}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 text-base mt-2 flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-yellow-500" />
                    {post.district || "Unknown District"}, Sri Lanka
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 text-base text-gray-700 dark:text-gray-300">
                <div className="flex items-center gap-3">
                  <Cake className="w-5 h-5 text-yellow-500" />
                  <span className="font-semibold">{post.age || "N/A"}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-lg">👑</span>
                  <span className="truncate">{post.caste || "N/A"}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Book className="w-5 h-5 text-yellow-500" />
                  <span className="truncate">{post.religion || "N/A"}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Briefcase className="w-5 h-5 text-yellow-500" />
                  <span className="truncate">{post.occupation || "N/A"}</span>
                </div>
              </div>

              <p className="text-gray-700 dark:text-gray-300 mt-5 text-base line-clamp-4 leading-relaxed h-24 overflow-hidden">
                {truncateText(post.description, 120)}
              </p>

              <div className="mt-auto pt-5 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-base">
                <div className="text-gray-500 dark:text-gray-400">{timeAgo(post.createdAt)}</div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handleRemove(post.id)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg border bg-red-100 border-red-400 text-red-600 hover:bg-red-200 transition-colors"
                  >
                    <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                    Remove
                  </button>
                  <button
                    onClick={() => openPopup(post)}
                    className="px-4 py-2 bg-yellow-500 dark:bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 dark:hover:bg-yellow-600 transition-colors"
                  >
                    View
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-md bg-black/60">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 max-w-full w-full sm:max-w-2xl shadow-2xl relative max-h-[90vh] flex flex-col">
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors text-2xl font-bold"
              aria-label="Close popup"
            >
              ✕
            </button>
            <div className="overflow-y-auto pr-2 sm:pr-4 space-y-6 flex-1 touch-auto">
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-3 border-gray-300 dark:border-gray-600">
                  <img
                    src={
                      selectedPost.avatar ||
                      (selectedPost.gender?.trim().toLowerCase() === "female"
                        ? "/female1.png"
                        : "/male1.png")
                    }
                    alt={`${selectedPost.fullName || "User"}'s avatar`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
                    {selectedPost.fullName || "Unknown"}
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2 text-sm sm:text-base">
                    <MapPin className="w-5 h-5 text-yellow-500" />
                    {selectedPost.district || "Unknown District"}, Sri Lanka
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-2">Description</h3>
                <div className="max-h-64 overflow-y-auto whitespace-normal scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-gray-500 scrollbar-track-gray-200 dark:scrollbar-track-gray-700 touch-auto">
                  <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-7 p-2">
                    {selectedPost.description || "No description available."}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3">Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base text-gray-700 dark:text-gray-300">
                  <p className="flex items-center gap-2">
                    <span className="font-semibold">Ref:</span> {selectedPost.refId || "N/A"}
                  </p>
                  <p className="flex items-center gap-2">
                    <Cake className="w-5 h-5 text-yellow-500" />
                    <span className="font-semibold">Age:</span> {selectedPost.age || "N/A"}
                  </p>
                  <p className="flex items-center gap-2">
                    <Book className="w-5 h-5 text-yellow-500" />
                    <span className="font-semibold">Religion:</span> {selectedPost.religion || "N/A"}
                  </p>
                  <p className="flex items-center gap-2">
                    <span className="text-lg">👑</span>
                    <span className="font-semibold">Caste:</span> {selectedPost.caste || "N/A"}
                  </p>
                  <p className="flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-yellow-500" />
                    <span className="font-semibold">Occupation:</span> {selectedPost.occupation || "N/A"}
                  </p>
                  <p className="flex items-center gap-2">
                    <Ruler className="w-5 h-5 text-yellow-500" />
                    <span className="font-semibold">Height:</span> {selectedPost.height ? `${selectedPost.height} cm` : "N/A"}
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3">Contact</h3>
                {!selectedPost.isAnonymous ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base text-gray-700 dark:text-gray-300">
                    <p className="flex items-center gap-2">
                      <Mail className="w-5 h-5 text-blue-500" />
                      <span className="font-semibold">Email:</span>{" "}
                      <a href={`mailto:${selectedPost.email}`} className="text-blue-600 hover:underline">
                        {selectedPost.email || "N/A"}
                      </a>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone className="w-5 h-5 text-blue-500" />
                      <span className="font-semibold">Phone:</span>{" "}
                      <a href={`tel:${selectedPost.phone}`} className="text-blue-600 hover:underline">
                        {selectedPost.phone || "N/A"}
                      </a>
                    </p>
                  </div>
                ) : (
                  <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed space-y-2">
                    <span className="block">
                      දැන්වීම් Reference අංකය <strong>Ref:{selectedPost.refId}</strong> සමග ඔබගේ යෝජනාව 
                      <a 
                        href="mailto:info@sikuruhathe.lk" 
                        className="text-blue-600 dark:text-blue-400 font-semibold underline ml-1"
                      >
                        info@sikuruhathe.lk
                      </a> 
                      වෙත එවන්න. අපි ඔබව ඔවුන් හා සම්බන්ධ කරන්නෙමු.
                    </span>
                    <span className="block mt-2">
                      Use ad reference number <strong>Ref:{selectedPost.refId}</strong> and send your proposal request to 
                      <a 
                        href="mailto:info@sikuruhathe.lk" 
                        className="text-blue-600 dark:text-blue-400 font-semibold underline ml-1"
                      >
                        info@sikuruhathe.lk
                      </a>. We will connect you with them.
                    </span>
                  </p>
                )}
              </div>

              <p className="text-gray-500 dark:text-gray-400 text-sm mt-4">
                Published {timeAgo(selectedPost.createdAt)}
              </p>
            </div>

            <div className="flex justify-end mt-4 sm:mt-6">
              <button
                onClick={closePopup}
                className="px-4 sm:px-6 py-2 sm:py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm sm:text-base font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// "use client";

// import { useState, useEffect } from "react";
// import { useSession } from "next-auth/react";
// import { Heart, Eye } from "lucide-react";

// type Post = {
//   id: string;
//   refId: string;
//   fullName: string;
//   description: string;
//   age: string;
//   caste: string;
//   religion: string;
//   district: string;
//   occupation: string;
//   email: string;
//   phone: string;
//   height: string;
//   createdAt: string;
//   avatar?: string;
//   gender?: string;
// };

// const hashStringToNumber = (str: string) => {
//   let hash = 0;
//   for (let i = 0; i < str.length; i++) {
//     hash = (hash << 5) - hash + str.charCodeAt(i);
//     hash |= 0;
//   }
//   return Math.abs(hash);
// };

// const calculateFakeViews = (postId: string, createdAt: string | undefined) => {
//   if (!postId) return 0;

//   const idHash = hashStringToNumber(postId);
//   const publishedDate = createdAt ? new Date(createdAt) : new Date();
//   if (isNaN(publishedDate.getTime())) return 0;

//   const now = new Date();
//   const diffMs = now.getTime() - publishedDate.getTime();
//   const diffMinutes = Math.floor(diffMs / (1000 * 60));
//   const diffHours = Math.floor(diffMinutes / 60);
//   const diffDays = Math.floor(diffHours / 24);

//   if (diffDays === 0) {
//     if (diffMinutes < 1) return Math.floor(Math.random() * 3) + 1;
//     return diffMinutes * (2 + (idHash % 4));
//   }

//   const base = (idHash % 100) + 500;
//   const growthPerDay = (idHash % 10) + 10;
//   const growthPerHour = (idHash % 3) + 2;

//   return base + diffDays * growthPerDay + diffHours * growthPerHour;
// };

// const truncateText = (text: string, maxLength: number) => {
//   if (!text) return "";
//   return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
// };

// const timeAgo = (dateString: string) => {
//   if (!dateString) return "just now";
//   const date = new Date(dateString);
//   const now = new Date();
//   const diffSec = Math.floor((now.getTime() - date.getTime()) / 1000);
//   const diffMin = Math.floor(diffSec / 60);
//   const diffHr = Math.floor(diffMin / 60);
//   const diffDay = Math.floor(diffHr / 24);
//   if (diffSec < 60) return `${diffSec}s ago`;
//   if (diffMin < 60) return `${diffMin}m ago`;
//   if (diffHr < 24) return `${diffHr}h ago`;
//   if (diffDay < 7) return `${diffDay} day${diffDay > 1 ? "s" : ""} ago`;
//   return date.toLocaleDateString("en-LK", {
//     year: "numeric",
//     month: "short",
//     day: "numeric",
//   });
// };

// export default function FavoritesPage() {
//   const { data: session } = useSession();
//   const userId = session?.user?.id;
//   const [savedPosts, setSavedPosts] = useState<Post[]>([]);
//   const [selectedPost, setSelectedPost] = useState<Post | null>(null);

//   // Fetch saved posts on mount
//   useEffect(() => {
//     if (!userId) return;

//     fetch(`/api/getSavedPosts?userId=${userId}`)
//       .then((res) => res.json())
//       .then((data) => {
//         setSavedPosts(data.posts || []);
//       })
//       .catch((err) => {
//         console.error("Failed to fetch saved posts", err);
//       });
//   }, [userId]);

//   // Handle popstate for popup
//   useEffect(() => {
//     const handlePopState = () => setSelectedPost(null);
//     window.addEventListener("popstate", handlePopState);
//     return () => window.removeEventListener("popstate", handlePopState);
//   }, []);

//   const openPopup = (post: Post) => {
//     setSelectedPost(post);
//     window.history.pushState({ popup: true }, "");
//   };

//   const closePopup = () => {
//     setSelectedPost(null);
//     if (window.history.state?.popup) window.history.back();
//   };

//   const handleRemove = async (postId: string) => {
//     if (!userId) {
//       alert("You must be logged in to remove posts.");
//       return;
//     }

//     try {
//       const res = await fetch("/api/savePost", {
//         method: "DELETE",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ userId, postId }),
//       });

//       if (!res.ok) throw new Error("Failed to remove from favorites");

//       setSavedPosts((prev) => prev.filter((post) => post.id !== postId));
//     } catch (err) {
//       console.error(err);
//       alert("Failed to remove from favorites. Try again.");
//     }
//   };

//   if (!userId) {
//     return (
//       <p className="text-center mt-10 text-gray-500 dark:text-gray-400">
//         Please log in to view favorites.
//       </p>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 dark:bg-gray-900 font-sans p-4 sm:p-6 lg:p-8">
//       <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
//         Your Favorites
//       </h1>

//       {savedPosts.length === 0 && (
//         <p className="text-center text-gray-500 dark:text-gray-400">
//           You have no saved posts.
//         </p>
//       )}

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//         {savedPosts.map((post) => (
//           <div
//             key={post.id}
//             className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden flex flex-col"
//           >
//             {/* Top badge: Ref & Views */}
//             <div className="absolute top-3 right-3 flex items-center gap-3 bg-white dark:bg-gray-900 bg-opacity-90 dark:bg-opacity-90 px-3 py-1 rounded-full shadow text-xs text-gray-700 dark:text-gray-200">
//               <p className="font-semibold mr-2">Ref {post.refId}</p>
//               <Eye className="w-4 h-4" />
//               <span>{calculateFakeViews(post.id, post.createdAt).toLocaleString()}</span>
//             </div>

//             <div className="p-5 flex flex-col h-full">
//               {/* Avatar + Name + Location */}
//               <div className="flex items-center gap-4 mt-5">
//                 <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border-2 border-gray-200 dark:border-gray-600">
//                   <img
//                     src={
//                       post.avatar ||
//                       (post.gender?.trim().toLowerCase() === "female"
//                         ? "/female1.png"
//                         : "/male1.png")
//                     }
//                     alt={`${post.fullName || "User"}'s avatar`}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <div className="flex-1 min-w-0">
//                   <h2 className="text-lg font-bold text-gray-900 dark:text-white truncate">
//                     {post.fullName || "Unknown"}
//                   </h2>
//                   <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 flex items-center gap-1 truncate">
//                     <span className="text-lg">📍</span>
//                     {post.district || "Unknown District"}, Sri Lanka
//                   </p>
//                 </div>
//               </div>

//               {/* Details grid */}
//               <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-700 dark:text-gray-300">
//                 <div className="flex items-center gap-2">
//                   <span className="text-yellow-500 text-lg">🎂</span>
//                   <span className="font-semibold">{post.age || "N/A"}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <span>👑</span>
//                   <span className="truncate">{post.caste || "N/A"}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <span>📖</span>
//                   <span className="truncate">{post.religion || "N/A"}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <span>💼</span>
//                   <span className="truncate">{post.occupation || "N/A"}</span>
//                 </div>
//               </div>

//               {/* Description */}
//               <p className="text-gray-700 dark:text-gray-300 mt-3 text-sm line-clamp-3 leading-relaxed">
//                 {truncateText(post.description, 100)}
//               </p>

//               {/* Footer */}
//               <div className="mt-auto pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-sm">
//                 <div className="text-gray-500 dark:text-gray-400">{timeAgo(post.createdAt)}</div>
//                 <div className="flex items-center gap-2">
//                   <button
//                     onClick={() => handleRemove(post.id)}
//                     className="flex items-center gap-1 px-3 py-1 rounded-lg border bg-red-100 border-red-400 text-red-600 hover:bg-red-200 transition-colors text-sm"
//                   >
//                     <Heart className="w-4 h-4 fill-red-500 text-red-500" />
//                     Remove
//                   </button>
//                   <button
//                     onClick={() => openPopup(post)}
//                     className="px-3 py-1 bg-yellow-400 dark:bg-yellow-400 text-white rounded-lg text-sm font-semibold hover:bg-yellow-500 dark:hover:bg-yellow-500 transition-colors"
//                   >
//                     View
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Popup */}
//       {selectedPost && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/50">
//           <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative max-h-[90vh] flex flex-col">
//             <button
//               onClick={closePopup}
//               className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors"
//               aria-label="Close popup"
//             >
//               ✕
//             </button>
//             <div className="overflow-y-auto pr-2">
//               <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
//                 {selectedPost.fullName || "Unknown"}
//               </h2>
//               <div className="space-y-4 text-gray-700 dark:text-gray-300">
//                 <p className="whitespace-pre-wrap">{selectedPost.description || "No description available."}</p>
//                 <div className="grid grid-cols-2 gap-2 text-sm">
//                   <p><span className="font-semibold">Ref:</span> {selectedPost.refId || "N/A"}</p>
//                   <p><span className="font-semibold">Age:</span> {selectedPost.age || "N/A"}</p>
//                   <p><span className="font-semibold">Religion:</span> {selectedPost.religion || "N/A"}</p>
//                   <p><span className="font-semibold">District:</span> {selectedPost.district || "N/A"}</p>
//                   <p><span className="font-semibold">Occupation:</span> {selectedPost.occupation || "N/A"}</p>
//                   <p><span className="font-semibold">Email:</span> <a href={`mailto:${selectedPost.email}`} className="text-blue-600 hover:underline">{selectedPost.email || "N/A"}</a></p>
//                   <p><span className="font-semibold">Phone:</span> <a href={`tel:${selectedPost.phone}`} className="text-blue-600 hover:underline">{selectedPost.phone || "N/A"}</a></p>
//                   <p><span className="font-semibold">Height:</span> {selectedPost.height ? `${selectedPost.height} cm` : "N/A"}</p>
//                   <p className="col-span-2 text-gray-500 mt-2">Published {timeAgo(selectedPost.createdAt)}</p>
//                 </div>
//               </div>
//             </div>
//             <div className="flex justify-end mt-6">
//               <button
//                 onClick={closePopup}
//                 className="px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// // "use client";

// // import { useState, useEffect } from "react";
// // import { useSession } from "next-auth/react";
// // import { Heart } from "lucide-react";

// // export default function FavoritesPage() {
// //   const { data: session } = useSession();
// //   const userId = session?.user?.id;

// //   const [savedPosts, setSavedPosts] = useState<any[]>([]);

// //   // Fetch saved posts on mount
// //   useEffect(() => {
// //     if (!userId) return;

// //     fetch(`/api/getSavedPosts?userId=${userId}`)
// //       .then((res) => res.json())
// //       .then((data) => {
// //         setSavedPosts(data.posts || []);
// //       });
// //   }, [userId]);

// //   const handleRemove = async (postId: string) => {
// //     if (!userId) return;

// //     try {
// //       const res = await fetch("/api/savePost", {
// //         method: "DELETE",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({ userId, postId }),
// //       });

// //       if (!res.ok) throw new Error("Failed to remove from favorites");

// //       // Remove from local state
// //       setSavedPosts((prev) => prev.filter((post) => post.id !== postId));
// //     } catch (err) {
// //       console.error(err);
// //       alert("Failed to remove from favorites. Try again.");
// //     }
// //   };

// //   if (!userId)
// //     return (
// //       <p className="text-center mt-10">Please log in to view favorites.</p>
// //     );

// //   return (
// //     <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 sm:p-6 lg:p-8">
// //       <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
// //         Your Favorites
// //       </h1>

// //       {savedPosts.length === 0 && (
// //         <p className="text-center text-gray-500 dark:text-gray-400">
// //           You have no saved posts.
// //         </p>
// //       )}

// //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
// //         {savedPosts.map((post) => (
// //           <div
// //             key={post.id}
// //             className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-5"
// //           >
// //             <h2 className="text-lg font-bold text-gray-900 dark:text-white">
// //               {post.fullName}
// //             </h2>
// //             <p className="text-gray-700 dark:text-gray-300">
// //               {post.description?.slice(0, 80) || ""}...
// //             </p>
// //             <button
// //               onClick={() => handleRemove(post.id)}
// //               className="flex items-center gap-1 mt-2 px-3 py-1 rounded-lg border bg-red-100 border-red-400 text-red-600 hover:bg-red-200 transition-colors"
// //             >
// //               <Heart className="w-4 h-4 fill-red-500 text-red-500" /> Remove
// //             </button>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }



// // // "use client";

// // // import { useState, useEffect } from "react";
// // // import { useSession } from "next-auth/react";
// // // import { Heart } from "lucide-react";

// // // export default function FavoritesPage() {
// // //   const { data: session } = useSession();
// // //   const userId = session?.user?.id;

// // //   const [savedPosts, setSavedPosts] = useState<any[]>([]);

// // //   useEffect(() => {
// // //     if (!userId) return;

// // //     fetch(`/api/getSavedPosts?userId=${userId}`)
// // //       .then((res) => res.json())
// // //       .then((data) => {
// // //         // Expect API to return full posts array directly
// // //         setSavedPosts(data.posts || []);
// // //       });
// // //   }, [userId]);

// // //   if (!userId)
// // //     return (
// // //       <p className="text-center mt-10">Please log in to view favorites.</p>
// // //     );

// // //   return (
// // //     <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 sm:p-6 lg:p-8">
// // //       <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
// // //         Your Favorites
// // //       </h1>

// // //       {savedPosts.length === 0 && (
// // //         <p className="text-center text-gray-500 dark:text-gray-400">
// // //           You have no saved posts.
// // //         </p>
// // //       )}

// // //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
// // //         {savedPosts.map((post) => (
// // //           <div
// // //             key={post.id}
// // //             className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-5"
// // //           >
// // //             <h2 className="text-lg font-bold text-gray-900 dark:text-white">
// // //               {post.fullName}
// // //             </h2>
// // //             <p className="text-gray-700 dark:text-gray-300">
// // //               {post.description?.slice(0, 80) || ""}...
// // //             </p>
// // //             <button
// // //               disabled
// // //               className="flex items-center gap-1 mt-2 px-3 py-1 rounded-lg border bg-red-100 border-red-400 text-red-600 cursor-not-allowed"
// // //             >
// // //               <Heart className="w-4 h-4 fill-red-500 text-red-500" /> Saved
// // //             </button>
// // //           </div>
// // //         ))}
// // //       </div>
// // //     </div>
// // //   );
// // // }


// // // // "use client";

// // // // import { useState, useEffect } from "react";
// // // // import { useSession } from "next-auth/react";
// // // // import { Heart } from "lucide-react";

// // // // export default function FavoritesPage() {
// // // //   const { data: session } = useSession();
// // // //   const userId = session?.user?.id;

// // // //   const [savedPosts, setSavedPosts] = useState<any[]>([]);

// // // //   useEffect(() => {
// // // //     if (!userId) return;

// // // //     fetch(`/api/getSavedPosts?userId=${userId}`)
// // // //       .then((res) => res.json())
// // // //       .then(async (data) => {
// // // //         // Fetch full post details
// // // //         const postIds = data.savedPostIds;
// // // //         if (postIds.length === 0) return;

// // // //         const postsRes = await fetch(`/api/getSavedPosts`, {
// // // //           method: "POST",
// // // //           headers: { "Content-Type": "application/json" },
// // // //           body: JSON.stringify({ ids: postIds }),
// // // //         });
// // // //         const postsData = await postsRes.json();
// // // //         setSavedPosts(postsData.posts || []);
// // // //       });
// // // //   }, [userId]);

// // // //   if (!userId) return <p className="text-center mt-10">Please log in to view favorites.</p>;

// // // //   return (
// // // //     <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-4 sm:p-6 lg:p-8">
// // // //       <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Your Favorites</h1>

// // // //       {savedPosts.length === 0 && (
// // // //         <p className="text-center text-gray-500 dark:text-gray-400">You have no saved posts.</p>
// // // //       )}

// // // //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
// // // //         {savedPosts.map((post) => (
// // // //           <div key={post.id} className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-5">
// // // //             <h2 className="text-lg font-bold text-gray-900 dark:text-white">{post.fullName}</h2>
// // // //             <p className="text-gray-700 dark:text-gray-300">{post.description.slice(0, 80)}...</p>
// // // //             <button
// // // //               disabled
// // // //               className="flex items-center gap-1 mt-2 px-3 py-1 rounded-lg border bg-red-100 border-red-400 text-red-600 cursor-not-allowed"
// // // //             >
// // // //               <Heart className="w-4 h-4 fill-red-500 text-red-500" /> Saved
// // // //             </button>
// // // //           </div>
// // // //         ))}
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

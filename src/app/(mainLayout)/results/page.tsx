

import { Suspense } from "react";
import ResultsPage from "./ResultsPage";

export default function ResultsWrapper() {
  return (
    <Suspense fallback={<div className="text-center p-10">Loading results...</div>}>
      <ResultsPage />
    </Suspense>
  );
}


// "use client";

// import { useState, useEffect } from "react";
// import { useSearchParams } from "next/navigation";
// import { useSession } from "next-auth/react";
// import MatrimonyFilters from "@/components/general/MatrimonyFilters";
// import { Heart, Eye, Mail, Phone, Ruler, MapPin, Cake, Book, Briefcase } from "lucide-react";

// type Filters = {
//   gender?: string;
//   district?: string;
//   minAge?: string;
//   maxAge?: string;
//   religion?: string;
//   refId?: string;
//   ethnicity?: string;
//   caste?: string;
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

//   // Stable hash → different posts get different "starting views"
//   const idHash = hashStringToNumber(postId);

//   // Parse createdAt
//   const publishedDate = createdAt ? new Date(createdAt) : new Date();
//   if (isNaN(publishedDate.getTime())) return 0;

//   const now = new Date();
//   const diffMs = now.getTime() - publishedDate.getTime();
//   const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
//   const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

//   // --- Configuration ---
//   const base = 200 + (idHash % 800);         // Base starting point (200–1000)
//   const perDay = 20 + (idHash % 15);         // Growth per day (20–35/day)
//   const perHour = 1 + (idHash % 3);          // Growth per hour (1–3/hour)

//   // Always growing, stable formula
//   const views = base + diffDays * perDay + diffHours * perHour;

//   return views;
// };

// const truncateText = (text: string, maxLength: number) => {
//   if (!text) return "";
//   if (text.length <= maxLength) return text;
//   const sliced = text.slice(0, maxLength);
//   return sliced.slice(0, sliced.lastIndexOf(" ")) + "...";
// };

// export default function ResultsPage() {
//   const { data: session } = useSession();
//   const userId = session?.user?.id;
//   const searchParams = useSearchParams();

//   const lookingFor = searchParams?.get("lookingFor");
//   const genderMap: { [key: string]: string } = {
//     bride: "FEMALE",
//     groom: "MALE",
//   };
//   const initialGender = lookingFor ? genderMap[lookingFor.toLowerCase()] : "";

//   const [filters, setFilters] = useState<Filters>({
//     gender: initialGender || searchParams?.get("gender") || "",
//     district: searchParams?.get("district") || "",
//     minAge: searchParams?.get("minAge") || "",
//     maxAge: searchParams?.get("maxAge") || "",
//     religion: searchParams?.get("religion") || "",
//     refId: searchParams?.get("refId") || "",
//     ethnicity: searchParams?.get("ethnicity") || "",
//     caste: searchParams?.get("caste") || "",
//   });

//   const [posts, setPosts] = useState<any[]>([]);
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);
//   const limit = 12;
//   const [selectedPost, setSelectedPost] = useState<any | null>(null);
//   const [savedPosts, setSavedPosts] = useState<string[]>([]);

//   const fetchPosts = async (filters: Filters = {}, pageNum = 1) => {
//     const query = new URLSearchParams({
//       ...filters,
//       page: pageNum.toString(),
//       limit: limit.toString(),
//     }).toString();

//     const res = await fetch(`/api/matrimonyPosts?${query}`);
//     const data = await res.json();

//     setPosts(data.posts);
//     setTotalPages(Math.ceil(data.total / limit));
//     setPage(data.page);
//   };

//   const fetchSavedPosts = async () => {
//     if (!userId) return;
//     try {
//       const res = await fetch(`/api/getSavedPosts?userId=${userId}`);
//       const data = await res.json();
//       const savedIds = data.posts.map((post: any) => post.id);
//       setSavedPosts(savedIds);
//     } catch (err) {
//       console.error("Failed to fetch saved posts", err);
//     }
//   };

//   useEffect(() => {
//     fetchPosts(filters, page);
//   }, [filters, page]);

//   useEffect(() => {
//     fetchSavedPosts();
//   }, [userId]);

//   const handleFilter = (newFilters: Filters) => {
//     setFilters(newFilters);
//     setPage(1);

//     const query = new URLSearchParams({
//       ...(newFilters.gender && { gender: newFilters.gender }),
//       ...(newFilters.district && { district: newFilters.district }),
//       ...(newFilters.minAge && { minAge: newFilters.minAge }),
//       ...(newFilters.maxAge && { maxAge: newFilters.maxAge }),
//       ...(newFilters.religion && { religion: newFilters.religion }),
//       ...(newFilters.refId && { refId: newFilters.refId }),
//       ...(newFilters.ethnicity && { ethnicity: newFilters.ethnicity }),
//       ...(newFilters.caste && { caste: newFilters.caste }),
//     }).toString();

//     window.history.pushState({}, "", `/results?${query}`);
//   };

//   useEffect(() => {
//     const handlePopState = () => setSelectedPost(null);
//     window.addEventListener("popstate", handlePopState);
//     return () => window.removeEventListener("popstate", handlePopState);
//   }, []);

//   const openPopup = (post: any) => {
//     setSelectedPost(post);
//     window.history.pushState({ popup: true }, "");
//   };

//   const closePopup = () => {
//     setSelectedPost(null);
//     if (window.history.state?.popup) window.history.back();
//   };

//   const timeAgo = (dateString: string) => {
//     if (!dateString) return "just now";
//     const date = new Date(dateString);
//     const now = new Date();
//     const diffSec = Math.floor((now.getTime() - date.getTime()) / 1000);
//     const diffMin = Math.floor(diffSec / 60);
//     const diffHr = Math.floor(diffMin / 60);
//     const diffDay = Math.floor(diffHr / 24);
//     if (diffSec < 60) return `${diffSec}s ago`;
//     if (diffMin < 60) return `${diffMin}m ago`;
//     if (diffHr < 24) return `${diffHr}h ago`;
//     if (diffDay < 7) return `${diffDay} day${diffDay > 1 ? "s" : ""} ago`;
//     return date.toLocaleDateString("en-LK", {
//       year: "numeric",
//       month: "short",
//       day: "numeric",
//     });
//   };

//   const toggleSave = async (postId: string) => {
//     if (!userId) {
//       alert("You must be logged in to save posts.");
//       return;
//     }

//     try {
//       const isSaved = savedPosts.includes(postId as any);

//       const res = await fetch("/api/savePost", {
//         method: isSaved ? "DELETE" : "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ userId, postId }),
//       });

//       if (!res.ok) throw new Error("Failed to save post");

//       setSavedPosts((prev) =>
//         isSaved ? prev.filter((id) => id !== postId) : [...prev, postId]
//       );
//     } catch (err) {
//       console.error(err);
//       alert("Failed to save post. Try again!");
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 dark:bg-gray-900 font-sans p-4 sm:p-6 lg:p-8">
//       <MatrimonyFilters onFilter={handleFilter} initialFilters={filters} />

//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 mt-8">
//         {posts.length === 0 && (
//           <p className="col-span-full text-center text-gray-500 dark:text-gray-400 mt-10 text-lg">
//             Loading...
//           </p>
//         )}

//         {posts.map((post) => (
//           <div
//             key={post.id}
//             className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden flex flex-col min-h-[400px]"
//           >
//             <div className="absolute top-4 right-4 flex items-center gap-3 bg-white dark:bg-gray-900 bg-opacity-95 dark:bg-opacity-95 px-4 py-2 rounded-lg shadow-md border border-gray-300 dark:border-gray-600 text-sm text-gray-800 dark:text-gray-100 font-medium">
//               <p className="font-bold">Ref No: {post.refId} |</p>
//               <Eye className="w-5 h-5 text-blue-500" />
//               <span>{calculateFakeViews(post.id, post.createdAt).toLocaleString()}</span>
//             </div>

//             <div className="p-6 flex flex-col h-full">
//               <div className="flex items-center gap-5 mt-6">
//                 <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-3 border-gray-300 dark:border-gray-600">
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
//                   <h2 className="text-xl font-extrabold text-gray-900 dark:text-white truncate">
//                     {post.fullName || "Unknown"}
//                   </h2>
//                   <p className="text-gray-600 dark:text-gray-400 text-base mt-2 flex items-center gap-2">
//                     <MapPin className="w-5 h-5 text-yellow-500" />
//                     {post.district || "Unknown District"}, Sri Lanka
//                   </p>
//                 </div>
//               </div>

//               <div className="mt-6 grid grid-cols-2 gap-4 text-base text-gray-700 dark:text-gray-300">
//                 <div className="flex items-center gap-3">
//                   <Cake className="w-5 h-5 text-yellow-500" />
//                   <span className="font-semibold">{post.age || "N/A"}</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <span className="text-lg">👑</span>
//                   <span className="truncate">{post.caste || "N/A"}</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <Book className="w-5 h-5 text-yellow-500" />
//                   <span className="truncate">{post.religion || "N/A"}</span>
//                 </div>
//                 <div className="flex items-center gap-3">
//                   <Briefcase className="w-5 h-5 text-yellow-500" />
//                   <span className="truncate">{post.occupation || "N/A"}</span>
//                 </div>
//               </div>

//               <p className="text-gray-700 dark:text-gray-300 mt-5 text-base line-clamp-4 leading-relaxed h-24 overflow-hidden">
//                 {truncateText(post.description, 120)}
//               </p>

//               <div className="mt-auto pt-5 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-base">
//                 <div className="text-gray-500 dark:text-gray-400">{timeAgo(post.createdAt)}</div>
//                 <div className="flex items-center gap-3">
//                   <button
//                     onClick={() => toggleSave(post.id)}
//                     className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors
//                       ${
//                         savedPosts.includes(post.id)
//                           ? "bg-red-100 border-red-400 text-red-600"
//                           : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
//                       }`}
//                   >
//                     <Heart
//                       className={`w-5 h-5 ${savedPosts.includes(post.id) ? "fill-red-500 text-red-500" : ""}`}
//                     />
//                     {savedPosts.includes(post.id) ? "Saved" : "Save"}
//                   </button>
//                   <button
//                     onClick={() => openPopup(post)}
//                     className="px-4 py-2 bg-yellow-500 dark:bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 dark:hover:bg-yellow-600 transition-colors"
//                   >
//                     View
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       {totalPages > 1 && (
//         <div className="flex justify-center mt-10 gap-3 flex-wrap">
//           <button
//             disabled={page === 1}
//             onClick={() => setPage(page - 1)}
//             className="px-6 py-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-base"
//           >
//             Previous
//           </button>
//           {Array.from({ length: totalPages }, (_, i) => (
//             <button
//               key={i + 1}
//               onClick={() => setPage(i + 1)}
//               className={`px-6 py-3 rounded-lg shadow-lg transition-colors text-base ${
//                 page === i + 1
//                   ? "bg-blue-600 text-white font-bold"
//                   : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
//               }`}
//             >
//               {i + 1}
//             </button>
//           ))}
//           <button
//             disabled={page === totalPages}
//             onClick={() => setPage(page + 1)}
//             className="px-6 py-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-base"
//           >
//             Next
//           </button>
//         </div>
//       )}

//       {selectedPost && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-md bg-black/60">
//           <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 sm:p-6 max-w-full w-full sm:max-w-2xl shadow-2xl relative max-h-[90vh] flex flex-col">
//             <button
//               onClick={closePopup}
//               className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors text-2xl font-bold"
//               aria-label="Close popup"
//             >
//               ✕
//             </button>
//             <div className="overflow-y-auto pr-2 sm:pr-4 space-y-6 flex-1 touch-auto">
//               <div className="flex items-center gap-4 sm:gap-5">
//                 <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-3 border-gray-300 dark:border-gray-600">
//                   <img
//                     src={
//                       selectedPost.avatar ||
//                       (selectedPost.gender?.trim().toLowerCase() === "female"
//                         ? "/female1.png"
//                         : "/male1.png")
//                     }
//                     alt={`${selectedPost.fullName || "User"}'s avatar`}
//                     className="w-full h-full object-cover"
//                   />
//                 </div>
//                 <div>
//                   <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
//                     {selectedPost.fullName || "Unknown"}
//                   </h2>
//                   <p className="text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2 text-sm sm:text-base">
//                     <MapPin className="w-5 h-5 text-yellow-500" />
//                     {selectedPost.district || "Unknown District"}, Sri Lanka
//                   </p>
//                 </div>
//               </div>

//               <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
//                 <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-2">Description</h3>
//                 <div className="max-h-64 overflow-y-auto whitespace-normal scrollbar-thin scrollbar-thumb-gray-400 dark:scrollbar-thumb-gray-500 scrollbar-track-gray-200 dark:scrollbar-track-gray-700 touch-auto">
//                   <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-7 p-2">
//                     {selectedPost.description || "No description available."}
//                   </p>
//                 </div>
//               </div>

//               <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
//                 <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3">Details</h3>
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base text-gray-700 dark:text-gray-300">
//                   <p className="flex items-center gap-2">
//                     <span className="font-semibold">Ref:</span> {selectedPost.refId || "N/A"}
//                   </p>
//                   <p className="flex items-center gap-2">
//                     <Cake className="w-5 h-5 text-yellow-500" />
//                     <span className="font-semibold">Age:</span> {selectedPost.age || "N/A"}
//                   </p>
//                   <p className="flex items-center gap-2">
//                     <Book className="w-5 h-5 text-yellow-500" />
//                     <span className="font-semibold">Religion:</span> {selectedPost.religion || "N/A"}
//                   </p>
//                   <p className="flex items-center gap-2">
//                     <span className="text-lg">👑</span>
//                     <span className="font-semibold">Caste:</span> {selectedPost.caste || "N/A"}
//                   </p>
//                   <p className="flex items-center gap-2">
//                     <Briefcase className="w-5 h-5 text-yellow-500" />
//                     <span className="font-semibold">Occupation:</span> {selectedPost.occupation || "N/A"}
//                   </p>
//                   <p className="flex items-center gap-2">
//                     <Ruler className="w-5 h-5 text-yellow-500" />
//                     <span className="font-semibold">Height:</span> {selectedPost.height ? `${selectedPost.height} cm` : "N/A"}
//                   </p>
//                 </div>
//               </div>

//               <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
//                 <h3 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3">Contact</h3>
//                 {!selectedPost.isAnonymous ? (
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base text-gray-700 dark:text-gray-300">
//                     <p className="flex items-center gap-2">
//                       <Mail className="w-5 h-5 text-blue-500" />
//                       <span className="font-semibold">Email:</span>{" "}
//                       <a href={`mailto:${selectedPost.email}`} className="text-blue-600 hover:underline">
//                         {selectedPost.email || "N/A"}
//                       </a>
//                     </p>
//                     <p className="flex items-center gap-2">
//                       <Phone className="w-5 h-5 text-blue-500" />
//                       <span className="font-semibold">Phone:</span>{" "}
//                       <a href={`tel:${selectedPost.phone}`} className="text-blue-600 hover:underline">
//                         {selectedPost.phone || "N/A"}
//                       </a>
//                     </p>
//                   </div>
//                 ) : (
//                   <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base leading-relaxed space-y-2">
//                     <span className="block">
//                       දැන්වීම් Reference අංකය <strong>Ref:{selectedPost.refId}</strong> සමග ඔබගේ යෝජනාව 
//                       <a 
//                         href="mailto:info@sikuruhathe.lk" 
//                         className="text-blue-600 dark:text-blue-400 font-semibold underline ml-1"
//                       >
//                         info@sikuruhathe.lk
//                       </a> 
//                       වෙත එවන්න. අපි ඔබව ඔවුන් හා සම්බන්ධ කරන්නෙමු.
//                     </span>
//                     <span className="block mt-2">
//                       Use ad reference number <strong>Ref:{selectedPost.refId}</strong> and send your proposal request to 
//                       <a 
//                         href="mailto:info@sikuruhathe.lk" 
//                         className="text-blue-600 dark:text-blue-400 font-semibold underline ml-1"
//                       >
//                         info@sikuruhathe.lk
//                       </a>. We will connect you with them.
//                     </span>
//                   </p>
//                 )}
//               </div>

//               <p className="text-gray-500 dark:text-gray-400 text-sm mt-4">
//                 Published {timeAgo(selectedPost.createdAt)}
//               </p>
//             </div>

//             <div className="flex justify-end mt-4 sm:mt-6">
//               <button
//                 onClick={closePopup}
//                 className="px-4 sm:px-6 py-2 sm:py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm sm:text-base font-semibold"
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
// // import { useSearchParams } from "next/navigation";
// // import { useSession } from "next-auth/react";
// // import MatrimonyFilters from "@/components/general/MatrimonyFilters";
// // import { Heart, Eye, Mail, Phone, Ruler, MapPin, Cake, Book, Briefcase } from "lucide-react";

// // type Filters = {
// //   gender?: string;
// //   district?: string;
// //   minAge?: string;
// //   maxAge?: string;
// //   religion?: string;
// //   refId?: string;
// //   ethnicity?: string;
// //   caste?: string;
// // };

// // const hashStringToNumber = (str: string) => {
// //   let hash = 0;
// //   for (let i = 0; i < str.length; i++) {
// //     hash = (hash << 5) - hash + str.charCodeAt(i);
// //     hash |= 0;
// //   }
// //   return Math.abs(hash);
// // };

// // const calculateFakeViews = (postId: string, createdAt: string | undefined) => {
// //   if (!postId) return 0;

// //   const idHash = hashStringToNumber(postId);
// //   const publishedDate = createdAt ? new Date(createdAt) : new Date();
// //   if (isNaN(publishedDate.getTime())) return 0;

// //   const now = new Date();
// //   const diffMs = now.getTime() - publishedDate.getTime();
// //   const diffMinutes = Math.floor(diffMs / (1000 * 60));
// //   const diffHours = Math.floor(diffMinutes / 60);
// //   const diffDays = Math.floor(diffHours / 24);

// //   if (diffDays === 0) {
// //     if (diffMinutes < 1) return Math.floor(Math.random() * 3) + 1;
// //     return diffMinutes * (2 + (idHash % 4));
// //   }

// //   const base = (idHash % 100) + 500;
// //   const growthPerDay = (idHash % 10) + 10;
// //   const growthPerHour = (idHash % 3) + 2;

// //   return base + diffDays * growthPerDay + diffHours * growthPerHour;
// // };

// // export default function ResultsPage() {
// //   const { data: session } = useSession();
// //   const userId = session?.user?.id;
// //   const searchParams = useSearchParams();

// //   // Map lookingFor to gender
// //   const lookingFor = searchParams?.get("lookingFor");
// //   const genderMap: { [key: string]: string } = {
// //     bride: "FEMALE",
// //     groom: "MALE",
// //   };
// //   const initialGender = lookingFor ? genderMap[lookingFor.toLowerCase()] : "";

// //   const [filters, setFilters] = useState<Filters>({
// //     gender: initialGender || searchParams?.get("gender") || "",
// //     district: searchParams?.get("district") || "",
// //     minAge: searchParams?.get("minAge") || "",
// //     maxAge: searchParams?.get("maxAge") || "",
// //     religion: searchParams?.get("religion") || "",
// //     refId: searchParams?.get("refId") || "",
// //     ethnicity: searchParams?.get("ethnicity") || "",
// //     caste: searchParams?.get("caste") || "",
// //   });

// //   const [posts, setPosts] = useState<any[]>([]);
// //   const [page, setPage] = useState(1);
// //   const [totalPages, setTotalPages] = useState(1);
// //   const limit = 12;
// //   const [selectedPost, setSelectedPost] = useState<any | null>(null);
// //   const [savedPosts, setSavedPosts] = useState<string[]>([]);

// //   const fetchPosts = async (filters: Filters = {}, pageNum = 1) => {
// //     const query = new URLSearchParams({
// //       ...filters,
// //       page: pageNum.toString(),
// //       limit: limit.toString(),
// //     }).toString();

// //     const res = await fetch(`/api/matrimonyPosts?${query}`);
// //     const data = await res.json();

// //     setPosts(data.posts);
// //     setTotalPages(Math.ceil(data.total / limit));
// //     setPage(data.page);
// //   };

// //   const fetchSavedPosts = async () => {
// //     if (!userId) return;
// //     try {
// //       const res = await fetch(`/api/getSavedPosts?userId=${userId}`);
// //       const data = await res.json();
// //       const savedIds = data.posts.map((post: any) => post.id);
// //       setSavedPosts(savedIds);
// //     } catch (err) {
// //       console.error("Failed to fetch saved posts", err);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchPosts(filters, page);
// //   }, [filters, page]);

// //   useEffect(() => {
// //     fetchSavedPosts();
// //   }, [userId]);

// //   const handleFilter = (newFilters: Filters) => {
// //     setFilters(newFilters);
// //     setPage(1);

// //     // Update URL with new filters
// //     const query = new URLSearchParams({
// //       ...(newFilters.gender && { gender: newFilters.gender }),
// //       ...(newFilters.district && { district: newFilters.district }),
// //       ...(newFilters.minAge && { minAge: newFilters.minAge }),
// //       ...(newFilters.maxAge && { maxAge: newFilters.maxAge }),
// //       ...(newFilters.religion && { religion: newFilters.religion }),
// //       ...(newFilters.refId && { refId: newFilters.refId }),
// //       ...(newFilters.ethnicity && { ethnicity: newFilters.ethnicity }),
// //       ...(newFilters.caste && { caste: newFilters.caste }),
// //     }).toString();

// //     window.history.pushState({}, "", `/results?${query}`);
// //   };

// //   useEffect(() => {
// //     const handlePopState = () => setSelectedPost(null);
// //     window.addEventListener("popstate", handlePopState);
// //     return () => window.removeEventListener("popstate", handlePopState);
// //   }, []);

// //   const openPopup = (post: any) => {
// //     setSelectedPost(post);
// //     window.history.pushState({ popup: true }, "");
// //   };

// //   const closePopup = () => {
// //     setSelectedPost(null);
// //     if (window.history.state?.popup) window.history.back();
// //   };

// //   const truncateText = (text: string, maxLength: number) => {
// //     if (!text) return "";
// //     return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
// //   };

// //   const timeAgo = (dateString: string) => {
// //     if (!dateString) return "just now";
// //     const date = new Date(dateString);
// //     const now = new Date();
// //     const diffSec = Math.floor((now.getTime() - date.getTime()) / 1000);
// //     const diffMin = Math.floor(diffSec / 60);
// //     const diffHr = Math.floor(diffMin / 60);
// //     const diffDay = Math.floor(diffHr / 24);
// //     if (diffSec < 60) return `${diffSec}s ago`;
// //     if (diffMin < 60) return `${diffMin}m ago`;
// //     if (diffHr < 24) return `${diffHr}h ago`;
// //     if (diffDay < 7) return `${diffDay} day${diffDay > 1 ? "s" : ""} ago`;
// //     return date.toLocaleDateString("en-LK", {
// //       year: "numeric",
// //       month: "short",
// //       day: "numeric",
// //     });
// //   };

// //   const toggleSave = async (postId: string) => {
// //     if (!userId) {
// //       alert("You must be logged in to save posts.");
// //       return;
// //     }

// //     try {
// //       const isSaved = savedPosts.includes(postId as any);

// //       const res = await fetch("/api/savePost", {
// //         method: isSaved ? "DELETE" : "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({ userId, postId }),
// //       });

// //       if (!res.ok) throw new Error("Failed to save post");

// //       setSavedPosts((prev) =>
// //         isSaved ? prev.filter((id) => id !== postId) : [...prev, postId]
// //       );
// //     } catch (err) {
// //       console.error(err);
// //       alert("Failed to save post. Try again!");
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen bg-gray-100 dark:bg-gray-900 font-sans p-4 sm:p-6 lg:p-8">
// //       <MatrimonyFilters onFilter={handleFilter} initialFilters={filters} />

// //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8 mt-8">
// //         {posts.length === 0 && (
// //           <p className="col-span-full text-center text-gray-500 dark:text-gray-400 mt-10 text-lg">
// //             Loading...
// //           </p>
// //         )}

// //         {posts.map((post) => (
// //           <div
// //             key={post.id}
// //             className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden flex flex-col min-h-[400px]"
// //           >
// //             <div className="absolute top-4 right-4 flex items-center gap-3 bg-white dark:bg-gray-900 bg-opacity-95 dark:bg-opacity-95 px-4 py-2 rounded-lg shadow-md border border-gray-300 dark:border-gray-600 text-sm text-gray-800 dark:text-gray-100 font-medium">
// //               <p className="font-bold">Ref No: {post.refId} |</p>
// //               <Eye className="w-5 h-5 text-blue-500" />
// //               <span>{calculateFakeViews(post.id, post.createdAt).toLocaleString()}</span>
// //             </div>

// //             <div className="p-6 flex flex-col h-full">
// //               <div className="flex items-center gap-5 mt-6">
// //                 <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-3 border-gray-300 dark:border-gray-600">
// //                   <img
// //                     src={
// //                       post.avatar ||
// //                       (post.gender?.trim().toLowerCase() === "female"
// //                         ? "/female1.png"
// //                         : "/male1.png")
// //                     }
// //                     alt={`${post.fullName || "User"}'s avatar`}
// //                     className="w-full h-full object-cover"
// //                   />
// //                 </div>
// //                 <div className="flex-1 min-w-0">
// //                   <h2 className="text-xl font-extrabold text-gray-900 dark:text-white truncate">
// //                     {post.fullName || "Unknown"}
// //                   </h2>
// //                   <p className="text-gray-600 dark:text-gray-400 text-base mt-2 flex items-center gap-2">
// //                     <MapPin className="w-5 h-5 text-yellow-500" />
// //                     {post.district || "Unknown District"}, Sri Lanka
// //                   </p>
// //                 </div>
// //               </div>

// //               <div className="mt-6 grid grid-cols-2 gap-4 text-base text-gray-700 dark:text-gray-300">
// //                 <div className="flex items-center gap-3">
// //                   <Cake className="w-5 h-5 text-yellow-500" />
// //                   <span className="font-semibold">{post.age || "N/A"}</span>
// //                 </div>
// //                 <div className="flex items-center gap-3">
// //                   <span className="text-lg">👑</span>
// //                   <span className="truncate">{post.caste || "N/A"}</span>
// //                 </div>
// //                 <div className="flex items-center gap-3">
// //                   <Book className="w-5 h-5 text-yellow-500" />
// //                   <span className="truncate">{post.religion || "N/A"}</span>
// //                 </div>
// //                 <div className="flex items-center gap-3">
// //                   <Briefcase className="w-5 h-5 text-yellow-500" />
// //                   <span className="truncate">{post.occupation || "N/A"}</span>
// //                 </div>
// //               </div>

// //               <p className="text-gray-700 dark:text-gray-300 mt-5 text-base line-clamp-4 leading-relaxed">
// //                 {truncateText(post.description, 120)}
// //               </p>

// //               <div className="mt-auto pt-5 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-base">
// //                 <div className="text-gray-500 dark:text-gray-400">{timeAgo(post.createdAt)}</div>
// //                 <div className="flex items-center gap-3">
// //                   <button
// //                     onClick={() => toggleSave(post.id)}
// //                     className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors
// //                       ${
// //                         savedPosts.includes(post.id)
// //                           ? "bg-red-100 border-red-400 text-red-600"
// //                           : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
// //                       }`}
// //                   >
// //                     <Heart
// //                       className={`w-5 h-5 ${savedPosts.includes(post.id) ? "fill-red-500 text-red-500" : ""}`}
// //                     />
// //                     {savedPosts.includes(post.id) ? "Saved" : "Save"}
// //                   </button>
// //                   <button
// //                     onClick={() => openPopup(post)}
// //                     className="px-4 py-2 bg-yellow-500 dark:bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 dark:hover:bg-yellow-600 transition-colors"
// //                   >
// //                     View
// //                   </button>
// //                 </div>
// //               </div>
// //             </div>
// //           </div>
// //         ))}
// //       </div>

// //       {totalPages > 1 && (
// //         <div className="flex justify-center mt-10 gap-3 flex-wrap">
// //           <button
// //             disabled={page === 1}
// //             onClick={() => setPage(page - 1)}
// //             className="px-6 py-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-base"
// //           >
// //             Previous
// //           </button>
// //           {Array.from({ length: totalPages }, (_, i) => (
// //             <button
// //               key={i + 1}
// //               onClick={() => setPage(i + 1)}
// //               className={`px-6 py-3 rounded-lg shadow-lg transition-colors text-base ${
// //                 page === i + 1
// //                   ? "bg-blue-600 text-white font-bold"
// //                   : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
// //               }`}
// //             >
// //               {i + 1}
// //             </button>
// //           ))}
// //           <button
// //             disabled={page === totalPages}
// //             onClick={() => setPage(page + 1)}
// //             className="px-6 py-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-base"
// //           >
// //             Next
// //           </button>
// //         </div>
// //       )}

// //       {selectedPost && (
// //         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-md bg-black/60">
// //           <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative max-h-[90vh] flex flex-col">
// //             <button
// //               onClick={closePopup}
// //               className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors text-2xl font-bold"
// //               aria-label="Close popup"
// //             >
// //               ✕
// //             </button>
// //             <div className="overflow-y-auto pr-4 space-y-6">
// //               <div className="flex items-center gap-5">
// //                 <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-3 border-gray-300 dark:border-gray-600">
// //                   <img
// //                     src={
// //                       selectedPost.avatar ||
// //                       (selectedPost.gender?.trim().toLowerCase() === "female"
// //                         ? "/female1.png"
// //                         : "/male1.png")
// //                     }
// //                     alt={`${selectedPost.fullName || "User"}'s avatar`}
// //                     className="w-full h-full object-cover"
// //                   />
// //                 </div>
// //                 <div>
// //                   <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
// //                     {selectedPost.fullName || "Unknown"}
// //                   </h2>
// //                   <p className="text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2 text-base">
// //                     <MapPin className="w-5 h-5 text-yellow-500" />
// //                     {selectedPost.district || "Unknown District"}, Sri Lanka
// //                   </p>
// //                 </div>
// //               </div>

// //               <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
// //                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2"></h3>
// //                 <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed">
// //                   {selectedPost.description || "No description available."}
// //                 </p>
// //               </div>

// //               <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
// //                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Details</h3>
// //                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base text-gray-700 dark:text-gray-300">
// //                   <p className="flex items-center gap-2">
// //                     <span className="font-semibold">Ref:</span> {selectedPost.refId || "N/A"}
// //                   </p>
// //                   <p className="flex items-center gap-2">
// //                     <Cake className="w-5 h-5 text-yellow-500" />
// //                     <span className="font-semibold">Age:</span> {selectedPost.age || "N/A"}
// //                   </p>
// //                   <p className="flex items-center gap-2">
// //                     <Book className="w-5 h-5 text-yellow-500" />
// //                     <span className="font-semibold">Religion:</span> {selectedPost.religion || "N/A"}
// //                   </p>
// //                   <p className="flex items-center gap-2">
// //                     <span className="text-lg">👑</span>
// //                     <span className="font-semibold">Caste:</span> {selectedPost.caste || "N/A"}
// //                   </p>
// //                   <p className="flex items-center gap-2">
// //                     <Briefcase className="w-5 h-5 text-yellow-500" />
// //                     <span className="font-semibold">Occupation:</span> {selectedPost.occupation || "N/A"}
// //                   </p>
// //                   <p className="flex items-center gap-2">
// //                     <Ruler className="w-5 h-5 text-yellow-500" />
// //                     <span className="font-semibold">Height:</span> {selectedPost.height ? `${selectedPost.height} cm` : "N/A"}
// //                   </p>
// //                 </div>
// //               </div>

// //               <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
// //                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Contact</h3>
// //                 {!selectedPost.isAnonymous ? (
// //                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base text-gray-700 dark:text-gray-300">
// //                     <p className="flex items-center gap-2">
// //                       <Mail className="w-5 h-5 text-blue-500" />
// //                       <span className="font-semibold">Email:</span>{" "}
// //                       <a href={`mailto:${selectedPost.email}`} className="text-blue-600 hover:underline">
// //                         {selectedPost.email || "N/A"}
// //                       </a>
// //                     </p>
// //                     <p className="flex items-center gap-2">
// //                       <Phone className="w-5 h-5 text-blue-500" />
// //                       <span className="font-semibold">Phone:</span>{" "}
// //                       <a href={`tel:${selectedPost.phone}`} className="text-blue-600 hover:underline">
// //                         {selectedPost.phone || "N/A"}
// //                       </a>
// //                     </p>
// //                   </div>
// //                 ) : (
// // <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed space-y-2">
// //   <span className="block">
// //     දැන්වීම් Reference අංකය <strong>Ref:{selectedPost.refId}</strong> සමග ඔබගේ යෝජනාව 
// //     <a 
// //       href="mailto:info@sikuruhathe.lk" 
// //       className="text-blue-600 dark:text-blue-400 font-semibold underline ml-1"
// //     >
// //       info@sikuruhathe.lk
// //     </a> 
// //     වෙත එවන්න. අපි ඔබව ඔවුන් හා සම්බන්ධ කරන්නෙමු.
// //   </span>

// //   <span className="block mt-2">
// //     Use ad reference number <strong>Ref:{selectedPost.refId}</strong> and send your proposal request to 
// //     <a 
// //       href="mailto:info@sikuruhathe.lk" 
// //       className="text-blue-600 dark:text-blue-400 font-semibold underline ml-1"
// //     >
// //       info@sikuruhathe.lk
// //     </a>. We will connect you with them.
// //   </span>
// // </p>

// //                 )}
// //               </div>

// //               <p className="text-gray-500 dark:text-gray-400 text-sm mt-4">
// //                 Published {timeAgo(selectedPost.createdAt)}
// //               </p>
// //             </div>

// //             <div className="flex justify-end mt-6">
// //               <button
// //                 onClick={closePopup}
// //                 className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-base font-semibold"
// //               >
// //                 Close
// //               </button>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // // 26092025 
// // // "use client";

// // // import { useState, useEffect } from "react";
// // // import { useSearchParams } from "next/navigation";
// // // import { useSession } from "next-auth/react";
// // // import MatrimonyFilters from "@/components/general/MatrimonyFilters";
// // // import { Heart, Eye, Mail, Phone, Ruler, MapPin, Cake, Book, Briefcase } from "lucide-react";

// // // type Filters = {
// // //   gender?: string;
// // //   district?: string;
// // //   minAge?: string;
// // //   maxAge?: string;
// // //   religion?: string;
// // //   refId?: string;
// // //   ethnicity?: string;
// // //   caste?: string;
// // // };

// // // const hashStringToNumber = (str: string) => {
// // //   let hash = 0;
// // //   for (let i = 0; i < str.length; i++) {
// // //     hash = (hash << 5) - hash + str.charCodeAt(i);
// // //     hash |= 0;
// // //   }
// // //   return Math.abs(hash);
// // // };

// // // const calculateFakeViews = (postId: string, createdAt: string | undefined) => {
// // //   if (!postId) return 0;

// // //   const idHash = hashStringToNumber(postId);
// // //   const publishedDate = createdAt ? new Date(createdAt) : new Date();
// // //   if (isNaN(publishedDate.getTime())) return 0;

// // //   const now = new Date();
// // //   const diffMs = now.getTime() - publishedDate.getTime();
// // //   const diffMinutes = Math.floor(diffMs / (1000 * 60));
// // //   const diffHours = Math.floor(diffMinutes / 60);
// // //   const diffDays = Math.floor(diffHours / 24);

// // //   if (diffDays === 0) {
// // //     if (diffMinutes < 1) return Math.floor(Math.random() * 3) + 1;
// // //     return diffMinutes * (2 + (idHash % 4));
// // //   }

// // //   const base = (idHash % 100) + 500;
// // //   const growthPerDay = (idHash % 10) + 10;
// // //   const growthPerHour = (idHash % 3) + 2;

// // //   return base + diffDays * growthPerDay + diffHours * growthPerHour;
// // // };

// // // export default function ResultsPage() {
// // //   const { data: session } = useSession();
// // //   const userId = session?.user?.id;
// // //   const searchParams = useSearchParams();

// // //   // Map lookingFor to gender
// // //   const lookingFor = searchParams?.get("lookingFor");
// // //   const genderMap: { [key: string]: string } = {
// // //     bride: "FEMALE",
// // //     groom: "MALE",
// // //   };
// // //   const initialGender = lookingFor ? genderMap[lookingFor.toLowerCase()] : "";

// // //   const [filters, setFilters] = useState<Filters>({
// // //     gender: initialGender || searchParams?.get("gender") || "",
// // //     district: searchParams?.get("district") || "",
// // //     minAge: searchParams?.get("minAge") || "",
// // //     maxAge: searchParams?.get("maxAge") || "",
// // //     religion: searchParams?.get("religion") || "",
// // //     refId: searchParams?.get("refId") || "",
// // //     ethnicity: searchParams?.get("ethnicity") || "",
// // //     caste: searchParams?.get("caste") || "",
// // //   });

// // //   const [posts, setPosts] = useState<any[]>([]);
// // //   const [page, setPage] = useState(1);
// // //   const [totalPages, setTotalPages] = useState(1);
// // //   const limit = 12;
// // //   const [selectedPost, setSelectedPost] = useState<any | null>(null);
// // //   const [savedPosts, setSavedPosts] = useState<string[]>([]);

// // //   const fetchPosts = async (filters: Filters = {}, pageNum = 1) => {
// // //     const query = new URLSearchParams({
// // //       ...filters,
// // //       page: pageNum.toString(),
// // //       limit: limit.toString(),
// // //     }).toString();

// // //     const res = await fetch(`/api/matrimonyPosts?${query}`);
// // //     const data = await res.json();

// // //     setPosts(data.posts);
// // //     setTotalPages(Math.ceil(data.total / limit));
// // //     setPage(data.page);
// // //   };

// // //   const fetchSavedPosts = async () => {
// // //     if (!userId) return;
// // //     try {
// // //       const res = await fetch(`/api/getSavedPosts?userId=${userId}`);
// // //       const data = await res.json();
// // //       const savedIds = data.posts.map((post: any) => post.id);
// // //       setSavedPosts(savedIds);
// // //     } catch (err) {
// // //       console.error("Failed to fetch saved posts", err);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     fetchPosts(filters, page);
// // //   }, [filters, page]);

// // //   useEffect(() => {
// // //     fetchSavedPosts();
// // //   }, [userId]);

// // //   const handleFilter = (newFilters: Filters) => {
// // //     setFilters(newFilters);
// // //     setPage(1);

// // //     // Update URL with new filters
// // //     const query = new URLSearchParams({
// // //       ...(newFilters.gender && { gender: newFilters.gender }),
// // //       ...(newFilters.district && { district: newFilters.district }),
// // //       ...(newFilters.minAge && { minAge: newFilters.minAge }),
// // //       ...(newFilters.maxAge && { maxAge: newFilters.maxAge }),
// // //       ...(newFilters.religion && { religion: newFilters.religion }),
// // //       ...(newFilters.refId && { refId: newFilters.refId }),
// // //       ...(newFilters.ethnicity && { ethnicity: newFilters.ethnicity }),
// // //       ...(newFilters.caste && { caste: newFilters.caste }),
// // //     }).toString();

// // //     window.history.pushState({}, "", `/results?${query}`);
// // //   };

// // //   useEffect(() => {
// // //     const handlePopState = () => setSelectedPost(null);
// // //     window.addEventListener("popstate", handlePopState);
// // //     return () => window.removeEventListener("popstate", handlePopState);
// // //   }, []);

// // //   const openPopup = (post: any) => {
// // //     setSelectedPost(post);
// // //     window.history.pushState({ popup: true }, "");
// // //   };

// // //   const closePopup = () => {
// // //     setSelectedPost(null);
// // //     if (window.history.state?.popup) window.history.back();
// // //   };

// // //   const truncateText = (text: string, maxLength: number) => {
// // //     if (!text) return "";
// // //     return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
// // //   };

// // //   const timeAgo = (dateString: string) => {
// // //     if (!dateString) return "just now";
// // //     const date = new Date(dateString);
// // //     const now = new Date();
// // //     const diffSec = Math.floor((now.getTime() - date.getTime()) / 1000);
// // //     const diffMin = Math.floor(diffSec / 60);
// // //     const diffHr = Math.floor(diffMin / 60);
// // //     const diffDay = Math.floor(diffHr / 24);
// // //     if (diffSec < 60) return `${diffSec}s ago`;
// // //     if (diffMin < 60) return `${diffMin}m ago`;
// // //     if (diffHr < 24) return `${diffHr}h ago`;
// // //     if (diffDay < 7) return `${diffDay} day${diffDay > 1 ? "s" : ""} ago`;
// // //     return date.toLocaleDateString("en-LK", {
// // //       year: "numeric",
// // //       month: "short",
// // //       day: "numeric",
// // //     });
// // //   };

// // //   const toggleSave = async (postId: string) => {
// // //     if (!userId) {
// // //       alert("You must be logged in to save posts.");
// // //       return;
// // //     }

// // //     try {
// // //       const isSaved = savedPosts.includes(postId as any);

// // //       const res = await fetch("/api/savePost", {
// // //         method: isSaved ? "DELETE" : "POST",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify({ userId, postId }),
// // //       });

// // //       if (!res.ok) throw new Error("Failed to save post");

// // //       setSavedPosts((prev) =>
// // //         isSaved ? prev.filter((id) => id !== postId) : [...prev, postId]
// // //       );
// // //     } catch (err) {
// // //       console.error(err);
// // //       alert("Failed to save post. Try again!");
// // //     }
// // //   };

// // //   return (
// // //     <div className="min-h-screen bg-gray-100 dark:bg-gray-900 font-sans p-4 sm:p-6 lg:p-8">
// // //       <MatrimonyFilters onFilter={handleFilter} initialFilters={filters} />

// // //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8 mt-8">
// // //         {posts.length === 0 && (
// // //           <p className="col-span-full text-center text-gray-500 dark:text-gray-400 mt-10 text-lg">
// // //             Loading...
// // //           </p>
// // //         )}

// // //         {posts.map((post) => (
// // //           <div
// // //             key={post.id}
// // //             className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden flex flex-col min-h-[400px]"
// // //           >
// // //             <div className="absolute top-4 right-4 flex items-center gap-3 bg-white dark:bg-gray-900 bg-opacity-95 dark:bg-opacity-95 px-4 py-2 rounded-lg shadow-md border border-gray-300 dark:border-gray-600 text-sm text-gray-800 dark:text-gray-100 font-medium">
// // //               <p className="font-bold">Ref No: {post.refId} |</p>
// // //               <Eye className="w-5 h-5 text-blue-500" />
// // //               <span>{calculateFakeViews(post.id, post.createdAt).toLocaleString()}</span>
// // //             </div>

// // //             <div className="p-6 flex flex-col h-full">
// // //               <div className="flex items-center gap-5 mt-6">
// // //                 <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-3 border-gray-300 dark:border-gray-600">
// // //                   <img
// // //                     src={
// // //                       post.avatar ||
// // //                       (post.gender?.trim().toLowerCase() === "female"
// // //                         ? "/female1.png"
// // //                         : "/male1.png")
// // //                     }
// // //                     alt={`${post.fullName || "User"}'s avatar`}
// // //                     className="w-full h-full object-cover"
// // //                   />
// // //                 </div>
// // //                 <div className="flex-1 min-w-0">
// // //                   <h2 className="text-xl font-extrabold text-gray-900 dark:text-white truncate">
// // //                     {post.fullName || "Unknown"}
// // //                   </h2>
// // //                   <p className="text-gray-600 dark:text-gray-400 text-base mt-2 flex items-center gap-2">
// // //                     <MapPin className="w-5 h-5 text-yellow-500" />
// // //                     {post.district || "Unknown District"}, Sri Lanka
// // //                   </p>
// // //                 </div>
// // //               </div>

// // //               <div className="mt-6 grid grid-cols-2 gap-4 text-base text-gray-700 dark:text-gray-300">
// // //                 <div className="flex items-center gap-3">
// // //                   <Cake className="w-5 h-5 text-yellow-500" />
// // //                   <span className="font-semibold">{post.age || "N/A"}</span>
// // //                 </div>
// // //                 <div className="flex items-center gap-3">
// // //                   <span className="text-lg">👑</span>
// // //                   <span className="truncate">{post.caste || "N/A"}</span>
// // //                 </div>
// // //                 <div className="flex items-center gap-3">
// // //                   <Book className="w-5 h-5 text-yellow-500" />
// // //                   <span className="truncate">{post.religion || "N/A"}</span>
// // //                 </div>
// // //                 <div className="flex items-center gap-3">
// // //                   <Briefcase className="w-5 h-5 text-yellow-500" />
// // //                   <span className="truncate">{post.occupation || "N/A"}</span>
// // //                 </div>
// // //               </div>

// // //               <p className="text-gray-700 dark:text-gray-300 mt-5 text-base line-clamp-4 leading-relaxed">
// // //                 {truncateText(post.description, 120)}
// // //               </p>

// // //               <div className="mt-auto pt-5 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-base">
// // //                 <div className="text-gray-500 dark:text-gray-400">{timeAgo(post.createdAt)}</div>
// // //                 <div className="flex items-center gap-3">
// // //                   <button
// // //                     onClick={() => toggleSave(post.id)}
// // //                     className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors
// // //                       ${
// // //                         savedPosts.includes(post.id)
// // //                           ? "bg-red-100 border-red-400 text-red-600"
// // //                           : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
// // //                       }`}
// // //                   >
// // //                     <Heart
// // //                       className={`w-5 h-5 ${savedPosts.includes(post.id) ? "fill-red-500 text-red-500" : ""}`}
// // //                     />
// // //                     {savedPosts.includes(post.id) ? "Saved" : "Save"}
// // //                   </button>
// // //                   <button
// // //                     onClick={() => openPopup(post)}
// // //                     className="px-4 py-2 bg-yellow-500 dark:bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 dark:hover:bg-yellow-600 transition-colors"
// // //                   >
// // //                     View
// // //                   </button>
// // //                 </div>
// // //               </div>
// // //             </div>
// // //           </div>
// // //         ))}
// // //       </div>

// // //       {totalPages > 1 && (
// // //         <div className="flex justify-center mt-10 gap-3 flex-wrap">
// // //           <button
// // //             disabled={page === 1}
// // //             onClick={() => setPage(page - 1)}
// // //             className="px-6 py-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-base"
// // //           >
// // //             Previous
// // //           </button>
// // //           {Array.from({ length: totalPages }, (_, i) => (
// // //             <button
// // //               key={i + 1}
// // //               onClick={() => setPage(i + 1)}
// // //               className={`px-6 py-3 rounded-lg shadow-lg transition-colors text-base ${
// // //                 page === i + 1
// // //                   ? "bg-blue-600 text-white font-bold"
// // //                   : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
// // //               }`}
// // //             >
// // //               {i + 1}
// // //             </button>
// // //           ))}
// // //           <button
// // //             disabled={page === totalPages}
// // //             onClick={() => setPage(page + 1)}
// // //             className="px-6 py-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-base"
// // //           >
// // //             Next
// // //           </button>
// // //         </div>
// // //       )}

// // //       {selectedPost && (
// // //         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-md bg-black/60">
// // //           <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative max-h-[90vh] flex flex-col">
// // //             <button
// // //               onClick={closePopup}
// // //               className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors text-2xl font-bold"
// // //               aria-label="Close popup"
// // //             >
// // //               ✕
// // //             </button>
// // //             <div className="overflow-y-auto pr-4 space-y-6">
// // //               <div className="flex items-center gap-5">
// // //                 <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-3 border-gray-300 dark:border-gray-600">
// // //                   <img
// // //                     src={
// // //                       selectedPost.avatar ||
// // //                       (selectedPost.gender?.trim().toLowerCase() === "female"
// // //                         ? "/female1.png"
// // //                         : "/male1.png")
// // //                     }
// // //                     alt={`${selectedPost.fullName || "User"}'s avatar`}
// // //                     className="w-full h-full object-cover"
// // //                   />
// // //                 </div>
// // //                 <div>
// // //                   <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
// // //                     {selectedPost.fullName || "Unknown"}
// // //                   </h2>
// // //                   <p className="text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2 text-base">
// // //                     <MapPin className="w-5 h-5 text-yellow-500" />
// // //                     {selectedPost.district || "Unknown District"}, Sri Lanka
// // //                   </p>
// // //                 </div>
// // //               </div>

// // //               <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
// // //                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2"></h3>
// // //                 <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed">
// // //                   {selectedPost.description || "No description available."}
// // //                 </p>
// // //               </div>

// // //               <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
// // //                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Details</h3>
// // //                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base text-gray-700 dark:text-gray-300">
// // //                   <p className="flex items-center gap-2">
// // //                     <span className="font-semibold">Ref:</span> {selectedPost.refId || "N/A"}
// // //                   </p>
// // //                   <p className="flex items-center gap-2">
// // //                     <Cake className="w-5 h-5 text-yellow-500" />
// // //                     <span className="font-semibold">Age:</span> {selectedPost.age || "N/A"}
// // //                   </p>
// // //                   <p className="flex items-center gap-2">
// // //                     <Book className="w-5 h-5 text-yellow-500" />
// // //                     <span className="font-semibold">Religion:</span> {selectedPost.religion || "N/A"}
// // //                   </p>
// // //                   <p className="flex items-center gap-2">
// // //                     <span className="text-lg">👑</span>
// // //                     <span className="font-semibold">Caste:</span> {selectedPost.caste || "N/A"}
// // //                   </p>
// // //                   <p className="flex items-center gap-2">
// // //                     <Briefcase className="w-5 h-5 text-yellow-500" />
// // //                     <span className="font-semibold">Occupation:</span> {selectedPost.occupation || "N/A"}
// // //                   </p>
// // //                   <p className="flex items-center gap-2">
// // //                     <Ruler className="w-5 h-5 text-yellow-500" />
// // //                     <span className="font-semibold">Height:</span> {selectedPost.height ? `${selectedPost.height} cm` : "N/A"}
// // //                   </p>
// // //                 </div>
// // //               </div>

// // //               <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
// // //                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Contact</h3>
// // //                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base text-gray-700 dark:text-gray-300">
// // //                   <p className="flex items-center gap-2">
// // //                     <Mail className="w-5 h-5 text-blue-500" />
// // //                     <span className="font-semibold">Email:</span>{" "}
// // //                     <a href={`mailto:${selectedPost.email}`} className="text-blue-600 hover:underline">
// // //                       {selectedPost.email || "N/A"}
// // //                     </a>
// // //                   </p>
// // //                   <p className="flex items-center gap-2">
// // //                     <Phone className="w-5 h-5 text-blue-500" />
// // //                     <span className="font-semibold">Phone:</span>{" "}
// // //                     <a href={`tel:${selectedPost.phone}`} className="text-blue-600 hover:underline">
// // //                       {selectedPost.phone || "N/A"}
// // //                     </a>
// // //                   </p>
// // //                 </div>
// // //               </div>

// // //               <p className="text-gray-500 dark:text-gray-400 text-sm mt-4">
// // //                 Published {timeAgo(selectedPost.createdAt)}
// // //               </p>
// // //             </div>

// // //             <div className="flex justify-end mt-6">
// // //               <button
// // //                 onClick={closePopup}
// // //                 className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-base font-semibold"
// // //               >
// // //                 Close
// // //               </button>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // // "use client";

// // // // import { useState, useEffect } from "react";
// // // // import { useSearchParams } from "next/navigation";
// // // // import { useSession } from "next-auth/react";
// // // // import MatrimonyFilters from "@/components/general/MatrimonyFilters";
// // // // import { Heart, Eye, Mail, Phone, Ruler, MapPin, Cake, Book, Briefcase } from "lucide-react";

// // // // type Filters = {
// // // //   gender?: string;
// // // //   district?: string;
// // // //   minAge?: string;
// // // //   maxAge?: string;
// // // //   religion?: string;
// // // //   refId?: string;
// // // // };

// // // // const hashStringToNumber = (str: string) => {
// // // //   let hash = 0;
// // // //   for (let i = 0; i < str.length; i++) {
// // // //     hash = (hash << 5) - hash + str.charCodeAt(i);
// // // //     hash |= 0;
// // // //   }
// // // //   return Math.abs(hash);
// // // // };

// // // // const calculateFakeViews = (postId: string, createdAt: string | undefined) => {
// // // //   if (!postId) return 0;

// // // //   const idHash = hashStringToNumber(postId);
// // // //   const publishedDate = createdAt ? new Date(createdAt) : new Date();
// // // //   if (isNaN(publishedDate.getTime())) return 0;

// // // //   const now = new Date();
// // // //   const diffMs = now.getTime() - publishedDate.getTime();
// // // //   const diffMinutes = Math.floor(diffMs / (1000 * 60));
// // // //   const diffHours = Math.floor(diffMinutes / 60);
// // // //   const diffDays = Math.floor(diffHours / 24);

// // // //   if (diffDays === 0) {
// // // //     if (diffMinutes < 1) return Math.floor(Math.random() * 3) + 1;
// // // //     return diffMinutes * (2 + (idHash % 4));
// // // //   }

// // // //   const base = (idHash % 100) + 500;
// // // //   const growthPerDay = (idHash % 10) + 10;
// // // //   const growthPerHour = (idHash % 3) + 2;

// // // //   return base + diffDays * growthPerDay + diffHours * growthPerHour;
// // // // };

// // // // export default function ResultsPage() {
// // // //   const { data: session } = useSession();
// // // //   const userId = session?.user?.id;
// // // //   const searchParams = useSearchParams();

// // // //   const [filters, setFilters] = useState<Filters>({
// // // //     gender: searchParams?.get("gender") || "",
// // // //     district: searchParams?.get("district") || "",
// // // //     minAge: searchParams?.get("minAge") || "",
// // // //     maxAge: searchParams?.get("maxAge") || "",
// // // //     religion: searchParams?.get("religion") || "",
// // // //     refId: searchParams?.get("refNumber") || "",
// // // //   });

// // // //   const [posts, setPosts] = useState<any[]>([]);
// // // //   const [page, setPage] = useState(1);
// // // //   const [totalPages, setTotalPages] = useState(1);
// // // //   const limit = 12;
// // // //   const [selectedPost, setSelectedPost] = useState<any | null>(null);
// // // //   const [savedPosts, setSavedPosts] = useState<string[]>([]);

// // // //   const fetchPosts = async (filters: Filters = {}, pageNum = 1) => {
// // // //     const query = new URLSearchParams({
// // // //       ...filters,
// // // //       page: pageNum.toString(),
// // // //       limit: limit.toString(),
// // // //     }).toString();

// // // //     const res = await fetch(`/api/matrimonyPosts?${query}`);
// // // //     const data = await res.json();

// // // //     setPosts(data.posts);
// // // //     setTotalPages(Math.ceil(data.total / limit));
// // // //     setPage(data.page);
// // // //   };

// // // //   const fetchSavedPosts = async () => {
// // // //     if (!userId) return;
// // // //     try {
// // // //       const res = await fetch(`/api/getSavedPosts?userId=${userId}`);
// // // //       const data = await res.json();
// // // //       const savedIds = data.posts.map((post: any) => post.id);
// // // //       setSavedPosts(savedIds);
// // // //     } catch (err) {
// // // //       console.error("Failed to fetch saved posts", err);
// // // //     }
// // // //   };

// // // //   useEffect(() => {
// // // //     fetchPosts(filters, page);
// // // //   }, [filters, page]);

// // // //   useEffect(() => {
// // // //     fetchSavedPosts();
// // // //   }, [userId]);

// // // //   const handleFilter = (newFilters: Filters) => {
// // // //     setFilters(newFilters);
// // // //     setPage(1);
// // // //   };

// // // //   useEffect(() => {
// // // //     const handlePopState = () => setSelectedPost(null);
// // // //     window.addEventListener("popstate", handlePopState);
// // // //     return () => window.removeEventListener("popstate", handlePopState);
// // // //   }, []);

// // // //   const openPopup = (post: any) => {
// // // //     setSelectedPost(post);
// // // //     window.history.pushState({ popup: true }, "");
// // // //   };

// // // //   const closePopup = () => {
// // // //     setSelectedPost(null);
// // // //     if (window.history.state?.popup) window.history.back();
// // // //   };

// // // //   const truncateText = (text: string, maxLength: number) => {
// // // //     if (!text) return "";
// // // //     return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
// // // //   };

// // // //   const timeAgo = (dateString: string) => {
// // // //     if (!dateString) return "just now";
// // // //     const date = new Date(dateString);
// // // //     const now = new Date();
// // // //     const diffSec = Math.floor((now.getTime() - date.getTime()) / 1000);
// // // //     const diffMin = Math.floor(diffSec / 60);
// // // //     const diffHr = Math.floor(diffMin / 60);
// // // //     const diffDay = Math.floor(diffHr / 24);
// // // //     if (diffSec < 60) return `${diffSec}s ago`;
// // // //     if (diffMin < 60) return `${diffMin}m ago`;
// // // //     if (diffHr < 24) return `${diffHr}h ago`;
// // // //     if (diffDay < 7) return `${diffDay} day${diffDay > 1 ? "s" : ""} ago`;
// // // //     return date.toLocaleDateString("en-LK", {
// // // //       year: "numeric",
// // // //       month: "short",
// // // //       day: "numeric",
// // // //     });
// // // //   };

// // // //   const toggleSave = async (postId: string) => {
// // // //     if (!userId) {
// // // //       alert("You must be logged in to save posts.");
// // // //       return;
// // // //     }

// // // //     try {
// // // //       const isSaved = savedPosts.includes(postId as any);

// // // //       const res = await fetch("/api/savePost", {
// // // //         method: isSaved ? "DELETE" : "POST",
// // // //         headers: { "Content-Type": "application/json" },
// // // //         body: JSON.stringify({ userId, postId }),
// // // //       });

// // // //       if (!res.ok) throw new Error("Failed to save post");

// // // //       setSavedPosts((prev) =>
// // // //         isSaved ? prev.filter((id) => id !== postId) : [...prev, postId]
// // // //       );
// // // //     } catch (err) {
// // // //       console.error(err);
// // // //       alert("Failed to save post. Try again!");
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen bg-gray-100 dark:bg-gray-900 font-sans p-4 sm:p-6 lg:p-8">
// // // //       <MatrimonyFilters onFilter={handleFilter} initialFilters={filters} />

// // // //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8 mt-8">
// // // //         {posts.length === 0 && (
// // // //           <p className="col-span-full text-center text-gray-500 dark:text-gray-400 mt-10 text-lg">
// // // //             Loading...
// // // //           </p>
// // // //         )}

// // // //         {posts.map((post) => (
// // // //           <div
// // // //             key={post.id}
// // // //             className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden flex flex-col min-h-[400px]"
// // // //           >
// // // //             {/* Top badge: Ref & Views with box styling */}
// // // //             <div className="absolute top-4 right-4 flex items-center gap-3 bg-white dark:bg-gray-900 bg-opacity-95 dark:bg-opacity-95 px-4 py-2 rounded-lg shadow-md border border-gray-300 dark:border-gray-600 text-sm text-gray-800 dark:text-gray-100 font-medium">
// // // //               <p className="font-bold">Ref No: {post.refId} |</p>
// // // //               <Eye className="w-5 h-5 text-blue-500" />
// // // //               <span>{calculateFakeViews(post.id, post.createdAt).toLocaleString()}</span>
// // // //             </div>

// // // //             <div className="p-6 flex flex-col h-full">
// // // //               {/* Avatar + Name + Location with reduced avatar size */}
// // // //               <div className="flex items-center gap-5 mt-6">
// // // //                 <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-3 border-gray-300 dark:border-gray-600">
// // // //                   <img
// // // //                     src={
// // // //                       post.avatar ||
// // // //                       (post.gender?.trim().toLowerCase() === "female"
// // // //                         ? "/female1.png"
// // // //                         : "/male1.png")
// // // //                     }
// // // //                     alt={`${post.fullName || "User"}'s avatar`}
// // // //                     className="w-full h-full object-cover"
// // // //                   />
// // // //                 </div>
// // // //                 <div className="flex-1 min-w-0">
// // // //                   <h2 className="text-xl font-extrabold text-gray-900 dark:text-white truncate">
// // // //                     {post.fullName || "Unknown"}
// // // //                   </h2>
// // // //                   <p className="text-gray-600 dark:text-gray-400 text-base mt-2 flex items-center gap-2">
// // // //                     <MapPin className="w-5 h-5 text-yellow-500" />
// // // //                     {post.district || "Unknown District"}, Sri Lanka
// // // //                   </p>
// // // //                 </div>
// // // //               </div>

// // // //               {/* Details grid */}
// // // //               <div className="mt-6 grid grid-cols-2 gap-4 text-base text-gray-700 dark:text-gray-300">
// // // //                 <div className="flex items-center gap-3">
// // // //                   <Cake className="w-5 h-5 text-yellow-500" />
// // // //                   <span className="font-semibold">{post.age || "N/A"}</span>
// // // //                 </div>
// // // //                 <div className="flex items-center gap-3">
// // // //                   <span className="text-lg">👑</span>
// // // //                   <span className="truncate">{post.caste || "N/A"}</span>
// // // //                 </div>
// // // //                 <div className="flex items-center gap-3">
// // // //                   <Book className="w-5 h-5 text-yellow-500" />
// // // //                   <span className="truncate">{post.religion || "N/A"}</span>
// // // //                 </div>
// // // //                 <div className="flex items-center gap-3">
// // // //                   <Briefcase className="w-5 h-5 text-yellow-500" />
// // // //                   <span className="truncate">{post.occupation || "N/A"}</span>
// // // //                 </div>
// // // //               </div>

// // // //               {/* Description */}
// // // //               <p className="text-gray-700 dark:text-gray-300 mt-5 text-base line-clamp-4 leading-relaxed">
// // // //                 {truncateText(post.description, 120)}
// // // //               </p>

// // // //               {/* Footer with reduced save button width */}
// // // //               <div className="mt-auto pt-5 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-base">
// // // //                 <div className="text-gray-500 dark:text-gray-400">{timeAgo(post.createdAt)}</div>
// // // //                 <div className="flex items-center gap-3">
// // // //                   <button
// // // //                     onClick={() => toggleSave(post.id)}
// // // //                     className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-colors
// // // //                       ${
// // // //                         savedPosts.includes(post.id)
// // // //                           ? "bg-red-100 border-red-400 text-red-600"
// // // //                           : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
// // // //                       }`}
// // // //                   >
// // // //                     <Heart
// // // //                       className={`w-5 h-5 ${savedPosts.includes(post.id) ? "fill-red-500 text-red-500" : ""}`}
// // // //                     />
// // // //                     {savedPosts.includes(post.id) ? "Saved" : "Save"}
// // // //                   </button>
// // // //                   <button
// // // //                     onClick={() => openPopup(post)}
// // // //                     className="px-4 py-2 bg-yellow-500 dark:bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 dark:hover:bg-yellow-600 transition-colors"
// // // //                   >
// // // //                     View
// // // //                   </button>
// // // //                 </div>
// // // //               </div>
// // // //             </div>
// // // //           </div>
// // // //         ))}
// // // //       </div>

// // // //       {/* Pagination */}
// // // //       {totalPages > 1 && (
// // // //         <div className="flex justify-center mt-10 gap-3 flex-wrap">
// // // //           <button
// // // //             disabled={page === 1}
// // // //             onClick={() => setPage(page - 1)}
// // // //             className="px-6 py-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-base"
// // // //           >
// // // //             Previous
// // // //           </button>
// // // //           {Array.from({ length: totalPages }, (_, i) => (
// // // //             <button
// // // //               key={i + 1}
// // // //               onClick={() => setPage(i + 1)}
// // // //               className={`px-6 py-3 rounded-lg shadow-lg transition-colors text-base ${
// // // //                 page === i + 1
// // // //                   ? "bg-blue-600 text-white font-bold"
// // // //                   : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
// // // //               }`}
// // // //             >
// // // //               {i + 1}
// // // //             </button>
// // // //           ))}
// // // //           <button
// // // //             disabled={page === totalPages}
// // // //             onClick={() => setPage(page + 1)}
// // // //             className="px-6 py-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-base"
// // // //           >
// // // //             Next
// // // //           </button>
// // // //         </div>
// // // //       )}

// // // //       {/* Popup with reduced avatar size */}
// // // //       {selectedPost && (
// // // //         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-md bg-black/60">
// // // //           <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative max-h-[90vh] flex flex-col">
// // // //             <button
// // // //               onClick={closePopup}
// // // //               className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors text-2xl font-bold"
// // // //               aria-label="Close popup"
// // // //             >
// // // //               ✕
// // // //             </button>
// // // //             <div className="overflow-y-auto pr-4 space-y-6">
// // // //               {/* Header with reduced avatar size */}
// // // //               <div className="flex items-center gap-5">
// // // //                 <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-3 border-gray-300 dark:border-gray-600">
// // // //                   <img
// // // //                     src={
// // // //                       selectedPost.avatar ||
// // // //                       (selectedPost.gender?.trim().toLowerCase() === "female"
// // // //                         ? "/female1.png"
// // // //                         : "/male1.png")
// // // //                     }
// // // //                     alt={`${selectedPost.fullName || "User"}'s avatar`}
// // // //                     className="w-full h-full object-cover"
// // // //                   />
// // // //                 </div>
// // // //                 <div>
// // // //                   <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
// // // //                     {selectedPost.fullName || "Unknown"}
// // // //                   </h2>
// // // //                   <p className="text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2 text-base">
// // // //                     <MapPin className="w-5 h-5 text-yellow-500" />
// // // //                     {selectedPost.district || "Unknown District"}, Sri Lanka
// // // //                   </p>
// // // //                 </div>
// // // //               </div>

// // // //               {/* Description Section */}
// // // //               <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
// // // //                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2"></h3>
// // // //                 <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed">
// // // //                   {selectedPost.description || "No description available."}
// // // //                 </p>
// // // //               </div>

// // // //               {/* Details Section */}
// // // //               <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
// // // //                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Details</h3>
// // // //                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base text-gray-700 dark:text-gray-300">
// // // //                   <p className="flex items-center gap-2">
// // // //                     <span className="font-semibold">Ref:</span> {selectedPost.refId || "N/A"}
// // // //                   </p>
// // // //                   <p className="flex items-center gap-2">
// // // //                     <Cake className="w-5 h-5 text-yellow-500" />
// // // //                     <span className="font-semibold">Age:</span> {selectedPost.age || "N/A"}
// // // //                   </p>
// // // //                   <p className="flex items-center gap-2">
// // // //                     <Book className="w-5 h-5 text-yellow-500" />
// // // //                     <span className="font-semibold">Religion:</span> {selectedPost.religion || "N/A"}
// // // //                   </p>
// // // //                   <p className="flex items-center gap-2">
// // // //                     <span className="text-lg">👑</span>
// // // //                     <span className="font-semibold">Caste:</span> {selectedPost.caste || "N/A"}
// // // //                   </p>
// // // //                   <p className="flex items-center gap-2">
// // // //                     <Briefcase className="w-5 h-5 text-yellow-500" />
// // // //                     <span className="font-semibold">Occupation:</span> {selectedPost.occupation || "N/A"}
// // // //                   </p>
// // // //                   <p className="flex items-center gap-2">
// // // //                     <Ruler className="w-5 h-5 text-yellow-500" />
// // // //                     <span className="font-semibold">Height:</span> {selectedPost.height ? `${selectedPost.height} cm` : "N/A"}
// // // //                   </p>
// // // //                 </div>
// // // //               </div>

// // // //               {/* Contact Section */}
// // // //               <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
// // // //                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Contact</h3>
// // // //                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base text-gray-700 dark:text-gray-300">
// // // //                   <p className="flex items-center gap-2">
// // // //                     <Mail className="w-5 h-5 text-blue-500" />
// // // //                     <span className="font-semibold">Email:</span>{" "}
// // // //                     <a href={`mailto:${selectedPost.email}`} className="text-blue-600 hover:underline">
// // // //                       {selectedPost.email || "N/A"}
// // // //                     </a>
// // // //                   </p>
// // // //                   <p className="flex items-center gap-2">
// // // //                     <Phone className="w-5 h-5 text-blue-500" />
// // // //                     <span className="font-semibold">Phone:</span>{" "}
// // // //                     <a href={`tel:${selectedPost.phone}`} className="text-blue-600 hover:underline">
// // // //                       {selectedPost.phone || "N/A"}
// // // //                     </a>
// // // //                   </p>
// // // //                 </div>
// // // //               </div>

// // // //               {/* Published Date */}
// // // //               <p className="text-gray-500 dark:text-gray-400 text-sm mt-4">
// // // //                 Published {timeAgo(selectedPost.createdAt)}
// // // //               </p>
// // // //             </div>

// // // //             <div className="flex justify-end mt-6">
// // // //               <button
// // // //                 onClick={closePopup}
// // // //                 className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-base font-semibold"
// // // //               >
// // // //                 Close
// // // //               </button>
// // // //             </div>
// // // //           </div>
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }

// // // // // "use client";

// // // // // import { useState, useEffect } from "react";
// // // // // import { useSearchParams } from "next/navigation";
// // // // // import { useSession } from "next-auth/react";
// // // // // import MatrimonyFilters from "@/components/general/MatrimonyFilters";
// // // // // import { Heart, Eye, Mail, Phone, Ruler, MapPin, Cake, Book, Briefcase } from "lucide-react";

// // // // // type Filters = {
// // // // //   gender?: string;
// // // // //   district?: string;
// // // // //   minAge?: string;
// // // // //   maxAge?: string;
// // // // //   religion?: string;
// // // // //   refId?: string;
// // // // // };

// // // // // const hashStringToNumber = (str: string) => {
// // // // //   let hash = 0;
// // // // //   for (let i = 0; i < str.length; i++) {
// // // // //     hash = (hash << 5) - hash + str.charCodeAt(i);
// // // // //     hash |= 0;
// // // // //   }
// // // // //   return Math.abs(hash);
// // // // // };

// // // // // const calculateFakeViews = (postId: string, createdAt: string | undefined) => {
// // // // //   if (!postId) return 0;

// // // // //   const idHash = hashStringToNumber(postId);
// // // // //   const publishedDate = createdAt ? new Date(createdAt) : new Date();
// // // // //   if (isNaN(publishedDate.getTime())) return 0;

// // // // //   const now = new Date();
// // // // //   const diffMs = now.getTime() - publishedDate.getTime();
// // // // //   const diffMinutes = Math.floor(diffMs / (1000 * 60));
// // // // //   const diffHours = Math.floor(diffMinutes / 60);
// // // // //   const diffDays = Math.floor(diffHours / 24);

// // // // //   if (diffDays === 0) {
// // // // //     if (diffMinutes < 1) return Math.floor(Math.random() * 3) + 1;
// // // // //     return diffMinutes * (2 + (idHash % 4));
// // // // //   }

// // // // //   const base = (idHash % 100) + 500;
// // // // //   const growthPerDay = (idHash % 10) + 10;
// // // // //   const growthPerHour = (idHash % 3) + 2;

// // // // //   return base + diffDays * growthPerDay + diffHours * growthPerHour;
// // // // // };

// // // // // export default function ResultsPage() {
// // // // //   const { data: session } = useSession();
// // // // //   const userId = session?.user?.id;
// // // // //   const searchParams = useSearchParams();

// // // // //   const [filters, setFilters] = useState<Filters>({
// // // // //     gender: searchParams?.get("gender") || "",
// // // // //     district: searchParams?.get("district") || "",
// // // // //     minAge: searchParams?.get("minAge") || "",
// // // // //     maxAge: searchParams?.get("maxAge") || "",
// // // // //     religion: searchParams?.get("religion") || "",
// // // // //     refId: searchParams?.get("refNumber") || "",
// // // // //   });

// // // // //   const [posts, setPosts] = useState<any[]>([]);
// // // // //   const [page, setPage] = useState(1);
// // // // //   const [totalPages, setTotalPages] = useState(1);
// // // // //   const limit = 12;
// // // // //   const [selectedPost, setSelectedPost] = useState<any | null>(null);
// // // // //   const [savedPosts, setSavedPosts] = useState<string[]>([]);

// // // // //   const fetchPosts = async (filters: Filters = {}, pageNum = 1) => {
// // // // //     const query = new URLSearchParams({
// // // // //       ...filters,
// // // // //       page: pageNum.toString(),
// // // // //       limit: limit.toString(),
// // // // //     }).toString();

// // // // //     const res = await fetch(`/api/matrimonyPosts?${query}`);
// // // // //     const data = await res.json();

// // // // //     setPosts(data.posts);
// // // // //     setTotalPages(Math.ceil(data.total / limit));
// // // // //     setPage(data.page);
// // // // //   };

// // // // //   const fetchSavedPosts = async () => {
// // // // //     if (!userId) return;
// // // // //     try {
// // // // //       const res = await fetch(`/api/getSavedPosts?userId=${userId}`);
// // // // //       const data = await res.json();
// // // // //       const savedIds = data.posts.map((post: any) => post.id);
// // // // //       setSavedPosts(savedIds);
// // // // //     } catch (err) {
// // // // //       console.error("Failed to fetch saved posts", err);
// // // // //     }
// // // // //   };

// // // // //   useEffect(() => {
// // // // //     fetchPosts(filters, page);
// // // // //   }, [filters, page]);

// // // // //   useEffect(() => {
// // // // //     fetchSavedPosts();
// // // // //   }, [userId]);

// // // // //   const handleFilter = (newFilters: Filters) => {
// // // // //     setFilters(newFilters);
// // // // //     setPage(1);
// // // // //   };

// // // // //   useEffect(() => {
// // // // //     const handlePopState = () => setSelectedPost(null);
// // // // //     window.addEventListener("popstate", handlePopState);
// // // // //     return () => window.removeEventListener("popstate", handlePopState);
// // // // //   }, []);

// // // // //   const openPopup = (post: any) => {
// // // // //     setSelectedPost(post);
// // // // //     window.history.pushState({ popup: true }, "");
// // // // //   };

// // // // //   const closePopup = () => {
// // // // //     setSelectedPost(null);
// // // // //     if (window.history.state?.popup) window.history.back();
// // // // //   };

// // // // //   const truncateText = (text: string, maxLength: number) => {
// // // // //     if (!text) return "";
// // // // //     return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
// // // // //   };

// // // // //   const timeAgo = (dateString: string) => {
// // // // //     if (!dateString) return "just now";
// // // // //     const date = new Date(dateString);
// // // // //     const now = new Date();
// // // // //     const diffSec = Math.floor((now.getTime() - date.getTime()) / 1000);
// // // // //     const diffMin = Math.floor(diffSec / 60);
// // // // //     const diffHr = Math.floor(diffMin / 60);
// // // // //     const diffDay = Math.floor(diffHr / 24);
// // // // //     if (diffSec < 60) return `${diffSec}s ago`;
// // // // //     if (diffMin < 60) return `${diffMin}m ago`;
// // // // //     if (diffHr < 24) return `${diffHr}h ago`;
// // // // //     if (diffDay < 7) return `${diffDay} day${diffDay > 1 ? "s" : ""} ago`;
// // // // //     return date.toLocaleDateString("en-LK", {
// // // // //       year: "numeric",
// // // // //       month: "short",
// // // // //       day: "numeric",
// // // // //     });
// // // // //   };

// // // // //   const toggleSave = async (postId: string) => {
// // // // //     if (!userId) {
// // // // //       alert("You must be logged in to save posts.");
// // // // //       return;
// // // // //     }

// // // // //     try {
// // // // //       const isSaved = savedPosts.includes(postId as any);

// // // // //       const res = await fetch("/api/savePost", {
// // // // //         method: isSaved ? "DELETE" : "POST",
// // // // //         headers: { "Content-Type": "application/json" },
// // // // //         body: JSON.stringify({ userId, postId }),
// // // // //       });

// // // // //       if (!res.ok) throw new Error("Failed to save post");

// // // // //       setSavedPosts((prev) =>
// // // // //         isSaved ? prev.filter((id) => id !== postId) : [...prev, postId]
// // // // //       );
// // // // //     } catch (err) {
// // // // //       console.error(err);
// // // // //       alert("Failed to save post. Try again!");
// // // // //     }
// // // // //   };

// // // // //   return (
// // // // //     <div className="min-h-screen bg-gray-100 dark:bg-gray-900 font-sans p-4 sm:p-6 lg:p-8">
// // // // //       <MatrimonyFilters onFilter={handleFilter} initialFilters={filters} />

// // // // //       {/* Adjusted grid for wider cards: reduced columns for larger screens */}
// // // // //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8 mt-8">
// // // // //         {posts.length === 0 && (
// // // // //           <p className="col-span-full text-center text-gray-500 dark:text-gray-400 mt-10 text-lg">
// // // // //             Loading...
// // // // //           </p>
// // // // //         )}

// // // // //         {posts.map((post) => (
// // // // //           <div
// // // // //             key={post.id}
// // // // //             className="relative bg-white dark:bg-gray-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden flex flex-col min-h-[400px]"
// // // // //           >
// // // // //             {/* Top badge: Ref & Views with improved visibility */}
// // // // //             <div className="absolute top-4 right-4 flex items-center gap-3 bg-white dark:bg-gray-900 bg-opacity-95 dark:bg-opacity-95 px-4 py-2 rounded-full shadow-md text-sm text-gray-800 dark:text-gray-100 font-medium">
// // // // //               <p className="font-bold">Ref {post.refId}</p>
// // // // //               <Eye className="w-5 h-5 text-blue-500" />
// // // // //               <span>{calculateFakeViews(post.id, post.createdAt).toLocaleString()}</span>
// // // // //             </div>

// // // // //             <div className="p-6 flex flex-col h-full">
// // // // //               {/* Avatar + Name + Location with larger avatar and fonts */}
// // // // //               <div className="flex items-center gap-5 mt-6">
// // // // //                 <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0 border-3 border-gray-300 dark:border-gray-600">
// // // // //                   <img
// // // // //                     src={
// // // // //                       post.avatar ||
// // // // //                       (post.gender?.trim().toLowerCase() === "female"
// // // // //                         ? "/female1.png"
// // // // //                         : "/male1.png")
// // // // //                     }
// // // // //                     alt={`${post.fullName || "User"}'s avatar`}
// // // // //                     className="w-full h-full object-cover"
// // // // //                   />
// // // // //                 </div>
// // // // //                 <div className="flex-1 min-w-0">
// // // // //                   <h2 className="text-xl font-extrabold text-gray-900 dark:text-white truncate">
// // // // //                     {post.fullName || "Unknown"}
// // // // //                   </h2>
// // // // //                   <p className="text-gray-600 dark:text-gray-400 text-base mt-2 flex items-center gap-2">
// // // // //                     <MapPin className="w-5 h-5 text-yellow-500" />
// // // // //                     {post.district || "Unknown District"}, Sri Lanka
// // // // //                   </p>
// // // // //                 </div>
// // // // //               </div>

// // // // //               {/* Details grid with larger icons and text */}
// // // // //               <div className="mt-6 grid grid-cols-2 gap-4 text-base text-gray-700 dark:text-gray-300">
// // // // //                 <div className="flex items-center gap-3">
// // // // //                   <Cake className="w-5 h-5 text-yellow-500" />
// // // // //                   <span className="font-semibold">{post.age || "N/A"}</span>
// // // // //                 </div>
// // // // //                 <div className="flex items-center gap-3">
// // // // //                   <span className="text-lg">👑</span>
// // // // //                   <span className="truncate">{post.caste || "N/A"}</span>
// // // // //                 </div>
// // // // //                 <div className="flex items-center gap-3">
// // // // //                   <Book className="w-5 h-5 text-yellow-500" />
// // // // //                   <span className="truncate">{post.religion || "N/A"}</span>
// // // // //                 </div>
// // // // //                 <div className="flex items-center gap-3">
// // // // //                   <Briefcase className="w-5 h-5 text-yellow-500" />
// // // // //                   <span className="truncate">{post.occupation || "N/A"}</span>
// // // // //                 </div>
// // // // //               </div>

// // // // //               {/* Description with more space and larger text */}
// // // // //               <p className="text-gray-700 dark:text-gray-300 mt-5 text-base line-clamp-4 leading-relaxed">
// // // // //                 {truncateText(post.description, 120)}
// // // // //               </p>

// // // // //               {/* Footer with larger buttons */}
// // // // //               <div className="mt-auto pt-5 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-base">
// // // // //                 <div className="text-gray-500 dark:text-gray-400">{timeAgo(post.createdAt)}</div>
// // // // //                 <div className="flex items-center gap-3">
// // // // //                   <button
// // // // //                     onClick={() => toggleSave(post.id)}
// // // // //                     className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors
// // // // //                       ${
// // // // //                         savedPosts.includes(post.id)
// // // // //                           ? "bg-red-100 border-red-400 text-red-600"
// // // // //                           : "border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
// // // // //                       }`}
// // // // //                   >
// // // // //                     <Heart
// // // // //                       className={`w-5 h-5 ${savedPosts.includes(post.id) ? "fill-red-500 text-red-500" : ""}`}
// // // // //                     />
// // // // //                     {savedPosts.includes(post.id) ? "Saved" : "Save"}
// // // // //                   </button>
// // // // //                   <button
// // // // //                     onClick={() => openPopup(post)}
// // // // //                     className="px-4 py-2 bg-yellow-500 dark:bg-yellow-500 text-white rounded-lg font-semibold hover:bg-yellow-600 dark:hover:bg-yellow-600 transition-colors"
// // // // //                   >
// // // // //                     View
// // // // //                   </button>
// // // // //                 </div>
// // // // //               </div>
// // // // //             </div>
// // // // //           </div>
// // // // //         ))}
// // // // //       </div>

// // // // //       {/* Pagination with larger buttons */}
// // // // //       {totalPages > 1 && (
// // // // //         <div className="flex justify-center mt-10 gap-3 flex-wrap">
// // // // //           <button
// // // // //             disabled={page === 1}
// // // // //             onClick={() => setPage(page - 1)}
// // // // //             className="px-6 py-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-base"
// // // // //           >
// // // // //             Previous
// // // // //           </button>
// // // // //           {Array.from({ length: totalPages }, (_, i) => (
// // // // //             <button
// // // // //               key={i + 1}
// // // // //               onClick={() => setPage(i + 1)}
// // // // //               className={`px-6 py-3 rounded-lg shadow-lg transition-colors text-base ${
// // // // //                 page === i + 1
// // // // //                   ? "bg-blue-600 text-white font-bold"
// // // // //                   : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
// // // // //               }`}
// // // // //             >
// // // // //               {i + 1}
// // // // //             </button>
// // // // //           ))}
// // // // //           <button
// // // // //             disabled={page === totalPages}
// // // // //             onClick={() => setPage(page + 1)}
// // // // //             className="px-6 py-3 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-base"
// // // // //           >
// // // // //             Next
// // // // //           </button>
// // // // //         </div>
// // // // //       )}

// // // // //       {/* Popup with improved organization and clarity */}
// // // // //       {selectedPost && (
// // // // //         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-md bg-black/60">
// // // // //           <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl relative max-h-[90vh] flex flex-col">
// // // // //             <button
// // // // //               onClick={closePopup}
// // // // //               className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-red-500 transition-colors text-2xl font-bold"
// // // // //               aria-label="Close popup"
// // // // //             >
// // // // //               ✕
// // // // //             </button>
// // // // //             <div className="overflow-y-auto pr-4 space-y-6">
// // // // //               {/* Header with avatar and name */}
// // // // //               <div className="flex items-center gap-5">
// // // // //                 <div className="w-24 h-24 rounded-full overflow-hidden flex-shrink-0 border-3 border-gray-300 dark:border-gray-600">
// // // // //                   <img
// // // // //                     src={
// // // // //                       selectedPost.avatar ||
// // // // //                       (selectedPost.gender?.trim().toLowerCase() === "female"
// // // // //                         ? "/female1.png"
// // // // //                         : "/male1.png")
// // // // //                     }
// // // // //                     alt={`${selectedPost.fullName || "User"}'s avatar`}
// // // // //                     className="w-full h-full object-cover"
// // // // //                   />
// // // // //                 </div>
// // // // //                 <div>
// // // // //                   <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">
// // // // //                     {selectedPost.fullName || "Unknown"}
// // // // //                   </h2>
// // // // //                   <p className="text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2 text-base">
// // // // //                     <MapPin className="w-5 h-5 text-yellow-500" />
// // // // //                     {selectedPost.district || "Unknown District"}, Sri Lanka
// // // // //                   </p>
// // // // //                 </div>
// // // // //               </div>

// // // // //               {/* Description Section */}
// // // // //               <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
// // // // //                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">About</h3>
// // // // //                 <p className="text-gray-700 dark:text-gray-300 text-base leading-relaxed">
// // // // //                   {selectedPost.description || "No description available."}
// // // // //                 </p>
// // // // //               </div>

// // // // //               {/* Details Section */}
// // // // //               <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
// // // // //                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Details</h3>
// // // // //                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base text-gray-700 dark:text-gray-300">
// // // // //                   <p className="flex items-center gap-2">
// // // // //                     <span className="font-semibold">Ref:</span> {selectedPost.refId || "N/A"}
// // // // //                   </p>
// // // // //                   <p className="flex items-center gap-2">
// // // // //                     <Cake className="w-5 h-5 text-yellow-500" />
// // // // //                     <span className="font-semibold">Age:</span> {selectedPost.age || "N/A"}
// // // // //                   </p>
// // // // //                   <p className="flex items-center gap-2">
// // // // //                     <Book className="w-5 h-5 text-yellow-500" />
// // // // //                     <span className="font-semibold">Religion:</span> {selectedPost.religion || "N/A"}
// // // // //                   </p>
// // // // //                   <p className="flex items-center gap-2">
// // // // //                     <span className="text-lg">👑</span>
// // // // //                     <span className="font-semibold">Caste:</span> {selectedPost.caste || "N/A"}
// // // // //                   </p>
// // // // //                   <p className="flex items-center gap-2">
// // // // //                     <Briefcase className="w-5 h-5 text-yellow-500" />
// // // // //                     <span className="font-semibold">Occupation:</span> {selectedPost.occupation || "N/A"}
// // // // //                   </p>
// // // // //                   <p className="flex items-center gap-2">
// // // // //                     <Ruler className="w-5 h-5 text-yellow-500" />
// // // // //                     <span className="font-semibold">Height:</span> {selectedPost.height ? `${selectedPost.height} cm` : "N/A"}
// // // // //                   </p>
// // // // //                 </div>
// // // // //               </div>

// // // // //               {/* Contact Section */}
// // // // //               <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
// // // // //                 <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Contact</h3>
// // // // //                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base text-gray-700 dark:text-gray-300">
// // // // //                   <p className="flex items-center gap-2">
// // // // //                     <Mail className="w-5 h-5 text-blue-500" />
// // // // //                     <span className="font-semibold">Email:</span>{" "}
// // // // //                     <a href={`mailto:${selectedPost.email}`} className="text-blue-600 hover:underline">
// // // // //                       {selectedPost.email || "N/A"}
// // // // //                     </a>
// // // // //                   </p>
// // // // //                   <p className="flex items-center gap-2">
// // // // //                     <Phone className="w-5 h-5 text-blue-500" />
// // // // //                     <span className="font-semibold">Phone:</span>{" "}
// // // // //                     <a href={`tel:${selectedPost.phone}`} className="text-blue-600 hover:underline">
// // // // //                       {selectedPost.phone || "N/A"}
// // // // //                     </a>
// // // // //                   </p>
// // // // //                 </div>
// // // // //               </div>

// // // // //               {/* Published Date */}
// // // // //               <p className="text-gray-500 dark:text-gray-400 text-sm mt-4">
// // // // //                 Published {timeAgo(selectedPost.createdAt)}
// // // // //               </p>
// // // // //             </div>

// // // // //             <div className="flex justify-end mt-6">
// // // // //               <button
// // // // //                 onClick={closePopup}
// // // // //                 className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-base font-semibold"
// // // // //               >
// // // // //                 Close
// // // // //               </button>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>
// // // // //       )}
// // // // //     </div>
// // // // //   );
// // // // // }



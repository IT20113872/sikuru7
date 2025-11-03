"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Heart } from "lucide-react";

export default function MatrimonyLandingPage() {
  const router = useRouter();

  const handleSearch = (type: string) => {
    router.push(`/results?lookingFor=${type}`);
  };

  const handleShowAll = () => {
    router.push("/results");
  };

  return (
    <div
      className="min-h-screen flex flex-col font-sans text-gray-100 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/background.png')" }}
    >
      <div className="min-h-screen w-full bg-black/50 flex flex-col">
        <div className="flex flex-col justify-center items-center py-10 px-4 sm:px-6 flex-1">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-black/70 backdrop-blur-xl border border-yellow-500/50 rounded-2xl sm:rounded-3xl p-6 sm:p-12 shadow-2xl max-w-3xl w-full text-center"
          >
            <motion.div whileHover={{ scale: 1.05 }} className="mb-6 relative">
              <div className="absolute inset-0 bg-gradient-radial from-yellow-400/20 via-transparent to-transparent rounded-full blur-2xl" />
              <img
                src="/home.png"
                alt="සිකුරු හතේ මංගල යෝජනා"
                className="relative mx-auto w-40 sm:w-56 md:w-72 drop-shadow-2xl object-contain"
              />
            </motion.div>

            <h1 className="text-base sm:text-2xl font-serif font-bold text-yellow-400 tracking-wide uppercase drop-shadow-md">
              Begin your endless love
            </h1>

            <div className="flex flex-wrap justify-center gap-4 sm:gap-12 mt-8">
              {["bride", "groom"].map((type) => (
                <motion.div
                  key={type}
                  whileHover={{ y: -6, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 250 }}
                  onClick={() => handleSearch(type)}
                  className="cursor-pointer border border-yellow-500/50 bg-gradient-to-br from-gray-800/40 to-gray-900/40 px-4 py-4 sm:px-6 sm:py-5 rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl flex flex-col items-center w-28 sm:w-36"
                >
                  <div className="w-16 h-16 sm:w-24 sm:h-24 flex items-center justify-center overflow-hidden rounded-full border-2 border-yellow-400/40">
                    <img
                      src={`/${type}.png`}
                      alt={type}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <span className="mt-3 text-sm sm:text-lg font-semibold text-gray-100 capitalize">
                    {type}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              onClick={handleShowAll}
              className="mt-8 sm:mt-10 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-6 py-2 sm:px-10 sm:py-3 rounded-lg sm:rounded-xl text-base sm:text-xl font-bold shadow-md hover:shadow-lg transition-all"
            >
              View All Ads
            </motion.button>
          </motion.div>
        </div>

        <div className="bg-black/60 backdrop-blur-md text-center py-4 sm:py-6 border-t border-b border-yellow-500/50">
          <h2 className="text-base sm:text-xl md:text-2xl font-serif font-bold uppercase tracking-wide text-yellow-100 drop-shadow-md">
            Sri Lanka’s Most Trusted Matrimonial Platform
          </h2>
        </div>

        <div className="bg-black/60 backdrop-blur-md py-8 sm:py-12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 px-4 sm:px-16">
          {[
            { icon: <Users size={28} className="sm:w-9 sm:h-9" />, text: "7-Day Reliable Support" },
            { icon: <ShieldCheck size={28} className="sm:w-9 sm:h-9" />, text: "Privacy & Security Focused" },
            { icon: <Heart size={28} className="sm:w-9 sm:h-9" />, text: "Genuine Matrimony Ads" },
          ].map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="border border-yellow-500/50 bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-5 sm:p-6 rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl text-center"
            >
              <div className="text-yellow-400 mb-2 sm:mb-3 flex justify-center">
                {feature.icon}
              </div>
              <p className="text-sm sm:text-lg font-semibold text-gray-200">
                {feature.text}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="bg-black/70 backdrop-blur-md text-center p-3 sm:p-4 text-xs sm:text-sm border-t border-yellow-500/50">
          <p className="text-gray-300">
            © සිකුරුහතේ.lk | No 1 Online Matrimony Service in Sri Lanka | Call 076-9260417
          </p>
        </div>
      </div>
    </div>
  );
}


// "use client";

// import { useRouter } from "next/navigation";
// import { motion } from "framer-motion";
// import { ShieldCheck, Users, Heart } from "lucide-react";

// export default function MatrimonyLandingPage() {
//   const router = useRouter();

//   const handleSearch = (type: string) => {
//     router.push(`/results?lookingFor=${type}`);
//   };

//   const handleShowAll = () => {
//     router.push("/results");
//   };

//   return (
//     <div
//       className="min-h-screen flex flex-col font-sans text-gray-100 bg-cover bg-center bg-no-repeat"
//       style={{ backgroundImage: "url('/background.png')" }}
//     >
//       {/* Overlay */}
//       <div className="min-h-screen w-full bg-black/50 flex flex-col">
        
//         {/* Hero */}
//         <div className="flex flex-col justify-center items-center py-10 px-4 sm:px-6 flex-1">
//           <motion.div
//             initial={{ opacity: 0, y: 40 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.7 }}
//             className="bg-black/70 backdrop-blur-xl border border-yellow-500/50 rounded-2xl sm:rounded-3xl p-6 sm:p-12 shadow-2xl max-w-3xl w-full text-center"
//           >
//             {/* Logo */}
//             <motion.div whileHover={{ scale: 1.05 }} className="mb-6 relative">
//               <div className="absolute inset-0 bg-gradient-radial from-yellow-400/20 via-transparent to-transparent rounded-full blur-2xl" />
//               <img
//                 src="/home.png"
//                 alt="සිකුරු හතේ මංගල යෝජනා"
//                 className="relative mx-auto w-40 sm:w-56 md:w-72 drop-shadow-2xl object-contain"
//               />
//             </motion.div>

//             {/* Heading */}
//             <h1 className="text-base sm:text-2xl font-serif font-bold text-yellow-400 tracking-wide uppercase drop-shadow-md">
//               Begin your endless love
//             </h1>

//             {/* Options */}
//             <div className="flex flex-wrap justify-center gap-4 sm:gap-12 mt-8">
//               {["bride", "groom"].map((type) => (
//                 <motion.div
//                   key={type}
//                   whileHover={{ y: -6, scale: 1.05 }}
//                   transition={{ type: "spring", stiffness: 250 }}
//                   onClick={() => handleSearch(type)}
//                   className="cursor-pointer border border-yellow-500/50 bg-gradient-to-br from-gray-800/40 to-gray-900/40 px-4 py-4 sm:px-6 sm:py-5 rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl flex flex-col items-center w-28 sm:w-36"
//                 >
//                   <div className="w-16 h-16 sm:w-24 sm:h-24 flex items-center justify-center overflow-hidden rounded-full border-2 border-yellow-400/40">
//                     <img
//                       src={`/${type}.png`}
//                       alt={type}
//                       className="w-full h-full object-cover rounded-full"
//                     />
//                   </div>
//                   <span className="mt-3 text-sm sm:text-lg font-semibold text-gray-100 capitalize">
//                     {type}
//                   </span>
//                 </motion.div>
//               ))}
//             </div>

//             {/* CTA */}
//             <motion.button
//               whileHover={{ scale: 1.05, y: -2 }}
//               onClick={handleShowAll}
//               className="mt-8 sm:mt-10 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-6 py-2 sm:px-10 sm:py-3 rounded-lg sm:rounded-xl text-base sm:text-xl font-bold shadow-md hover:shadow-lg transition-all"
//             >
//               View All Ads
//             </motion.button>
//           </motion.div>
//         </div>

//         {/* Tagline */}
//         <div className="bg-black/60 backdrop-blur-md text-center py-4 sm:py-6 border-t border-b border-yellow-500/50">
//           <h2 className="text-base sm:text-xl md:text-2xl font-serif font-bold uppercase tracking-wide text-yellow-100 drop-shadow-md">
//             Sri Lanka’s Most Trusted Matrimonial Platform
//           </h2>
//         </div>

//         {/* Features */}
//         <div className="bg-black/60 backdrop-blur-md py-8 sm:py-12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 px-4 sm:px-16">
//           {[
//             { icon: <Users size={28} className="sm:w-9 sm:h-9" />, text: "7-Day Reliable Support" },
//             { icon: <ShieldCheck size={28} className="sm:w-9 sm:h-9" />, text: "Privacy & Security Focused" },
//             { icon: <Heart size={28} className="sm:w-9 sm:h-9" />, text: "Genuine Matrimony Ads" },
//           ].map((feature, i) => (
//             <motion.div
//               key={i}
//               whileHover={{ y: -4 }}
//               className="border border-yellow-500/50 bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-5 sm:p-6 rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl text-center"
//             >
//               <div className="text-yellow-400 mb-2 sm:mb-3 flex justify-center">
//                 {feature.icon}
//               </div>
//               <p className="text-sm sm:text-lg font-semibold text-gray-200">
//                 {feature.text}
//               </p>
//             </motion.div>
//           ))}
//         </div>

//         {/* Footer */}
//         <div className="bg-black/70 backdrop-blur-md text-center p-3 sm:p-4 text-xs sm:text-sm border-t border-yellow-500/50">
//           <p className="text-gray-300">
//             © සිකුරුහතේ.lk | No 1 Online Matrimony Service in Sri Lanka | Call 076-9260417
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }


// // "use client";

// // import { useRouter } from "next/navigation";
// // import { motion } from "framer-motion";
// // import { ShieldCheck, Users, Heart } from "lucide-react";

// // export default function MatrimonyLandingPage() {
// //   const router = useRouter();

// //   const handleSearch = (type: string) => {
// //     router.push(`/results?lookingFor=${type}`);
// //   };

// //   const handleShowAll = () => {
// //     router.push("/results");
// //   };

// //   return (
// //     <div
// //       className="min-h-screen flex flex-col font-sans text-gray-100 bg-cover bg-center bg-no-repeat"
// //       style={{ backgroundImage: "url('/background.png')" }}
// //     >
// //       {/* Overlay */}
// //       <div className="min-h-screen w-full bg-black/50 flex flex-col">
        
// //         {/* Hero */}
// //         <div className="flex flex-col justify-center items-center py-12 px-6 flex-1">
// //           <motion.div
// //             initial={{ opacity: 0, y: 40 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.7 }}
// //             className="bg-black/70 backdrop-blur-xl border border-yellow-500/50 rounded-3xl p-8 sm:p-12 shadow-2xl max-w-3xl w-full text-center"
// //           >
// //             {/* Logo */}
// //             <motion.div whileHover={{ scale: 1.05 }} className="mb-6 relative">
// //               <div className="absolute inset-0 bg-gradient-radial from-yellow-400/20 via-transparent to-transparent rounded-full blur-2xl" />
// //               <img
// //                 src="/home.png"
// //                 alt="සිකුරු හතේ මංගල යෝජනා"
// //                 className="relative mx-auto w-56 sm:w-72 md:w-80 drop-shadow-2xl object-contain"
// //               />
// //             </motion.div>

// //             {/* Heading */}
// //             <h1 className="text-lg sm:text-2xl font-serif font-bold text-yellow-400 tracking-wide uppercase drop-shadow-md">
// //               Begin your endless love
// //             </h1>

// //             {/* Options
// //             <div className="flex justify-center gap-8 sm:gap-12 mt-10">
// //               {["bride", "groom"].map((type) => (
// //                 <motion.div
// //                   key={type}
// //                   whileHover={{ y: -6, scale: 1.05 }}
// //                   transition={{ type: "spring", stiffness: 250 }}
// //                   onClick={() => handleSearch(type)}
// //                   className="cursor-pointer border border-yellow-500/50 bg-gradient-to-br from-gray-800/40 to-gray-900/40 px-6 py-5 rounded-2xl shadow-md hover:shadow-xl flex flex-col items-center w-32 sm:w-36"
// //                 >
// //                   <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center overflow-hidden rounded-full border-2 border-yellow-400/40">
// //                     <img
// //                       src={`/${type}.png`}
// //                       alt={type}
// //                       className="w-full h-full object-cover rounded-full"
// //                     />
// //                   </div>
// //                   <span className="mt-3 text-base sm:text-lg font-semibold text-gray-100 capitalize">
// //                     {type}
// //                   </span>
// //                 </motion.div>
// //               ))}
// //             </div> */}

// //             {/* Options */}
// //             <div className="flex flex-wrap justify-center gap-6 sm:gap-12 mt-10">
// //               {["bride", "groom"].map((type) => (
// //                 <motion.div
// //                   key={type}
// //                   whileHover={{ y: -6, scale: 1.05 }}
// //                   transition={{ type: "spring", stiffness: 250 }}
// //                   onClick={() => handleSearch(type)}
// //                   className="cursor-pointer border border-yellow-500/50 bg-gradient-to-br from-gray-800/40 to-gray-900/40 px-6 py-5 rounded-2xl shadow-md hover:shadow-xl flex flex-col items-center w-28 sm:w-36"
// //                 >
// //                   <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center overflow-hidden rounded-full border-2 border-yellow-400/40">
// //                     <img
// //                       src={`/${type}.png`}
// //                       alt={type}
// //                       className="w-full h-full object-cover rounded-full"
// //                     />
// //                   </div>
// //                   <span className="mt-3 text-base sm:text-lg font-semibold text-gray-100 capitalize">
// //                     {type}
// //                   </span>
// //                 </motion.div>
// //               ))}
// //             </div>


// //             {/* CTA */}
// //             <motion.button
// //               whileHover={{ scale: 1.05, y: -2 }}
// //               onClick={handleShowAll}
// //               className="mt-10 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-10 py-3 rounded-xl text-lg sm:text-xl font-bold shadow-md hover:shadow-lg transition-all"
// //             >
// //               View All Ads
// //             </motion.button>
// //           </motion.div>
// //         </div>

// //         {/* Tagline */}
// //         <div className="bg-black/60 backdrop-blur-md text-center py-6 border-t border-b border-yellow-500/50">
// //           <h2 className="text-lg sm:text-xl md:text-2xl font-serif font-bold uppercase tracking-wide text-yellow-100 drop-shadow-md">
// //             Sri Lanka’s Most Trusted Matrimonial Platform
// //           </h2>
// //         </div>

// //         {/* Features */}
// //         <div className="bg-black/60 backdrop-blur-md py-12 grid grid-cols-1 sm:grid-cols-3 gap-8 px-6 sm:px-16">
// //           {[
// //             { icon: <Users size={36} />, text: "7-Day Reliable Support" },
// //             { icon: <ShieldCheck size={36} />, text: "Privacy & Security Focused" },
// //             { icon: <Heart size={36} />, text: "Genuine Matrimony Ads" },
// //           ].map((feature, i) => (
// //             <motion.div
// //               key={i}
// //               whileHover={{ y: -4 }}
// //               className="border border-yellow-500/50 bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-6 rounded-2xl shadow-md hover:shadow-xl text-center"
// //             >
// //               <div className="text-yellow-400 mb-3 flex justify-center">
// //                 {feature.icon}
// //               </div>
// //               <p className="text-base sm:text-lg font-semibold text-gray-200">
// //                 {feature.text}
// //               </p>
// //             </motion.div>
// //           ))}
// //         </div>

// //         {/* Footer */}
// //         <div className="bg-black/70 backdrop-blur-md text-center p-4 text-sm border-t border-yellow-500/50">
// //           <p className="text-gray-300">
// //             © සිකුරුහතේ.lk | No 1 Online Matrimony Service in Sri Lanka | Call 076-9260417
// //           </p>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }


// // // "use client";

// // // import { useRouter } from "next/navigation";
// // // import { motion } from "framer-motion";
// // // import { ShieldCheck, Users, Heart } from "lucide-react";

// // // export default function MatrimonyLandingPage() {
// // //   const router = useRouter();

// // //   const handleSearch = (type: string) => {
// // //     router.push(`/results?lookingFor=${type}`);
// // //   };

// // //   const handleShowAll = () => {
// // //     router.push("/results");
// // //   };

// // //   return (
// // //     <div
// // //       className="min-h-screen flex flex-col font-sans text-gray-100 bg-cover bg-center bg-no-repeat"
// // //       style={{ backgroundImage: "url('/background.png')" }}
// // //     >
// // //       {/* Overlay */}
// // //       <div className="min-h-screen w-full bg-black/40 flex flex-col">
        
// // //         {/* Hero */}
// // //         <div className="flex-1 flex justify-center items-center py-16 px-6">
// // //           <motion.div
// // //             initial={{ opacity: 0, y: 50 }}
// // //             animate={{ opacity: 1, y: 0 }}
// // //             transition={{ duration: 0.8 }}
// // //             className="bg-black/70 backdrop-blur-xl border border-yellow-500/50 rounded-3xl p-10 sm:p-14 shadow-2xl max-w-2xl w-full text-center"
// // //           >
// // //             {/* Logo */}
// // //             <motion.div
// // //               whileHover={{ scale: 1.05 }}
// // //               className="mb-10 relative"
// // //             >
// // //               <div className="absolute inset-0 bg-gradient-radial from-yellow-400/20 via-transparent to-transparent rounded-full blur-2xl" />
// // //               <img
// // //                 src="/home.png"
// // //                 alt="සිකුරු හතේ මංගල යෝජනා"
// // //                 // className="relative mx-auto w-64 sm:w-80 md:w-96 drop-shadow-2xl object-contain"
// // //                 className="relative mx-auto w-80 sm:w-86 md:w-[28rem] drop-shadow-2xl object-contain"
// // //               />
// // //             </motion.div>

// // //             {/* Heading */}
// // //             <h1 className="text-xl sm:text-2xl font-serif font-bold text-yellow-400 tracking-wide uppercase drop-shadow-md">
// // //               {/* All you need is love */}
// // //               Begin your endless love
// // //             </h1>

// // //             {/* Options */}
// // //             <div className="flex justify-center gap-10 sm:gap-14 mt-12">
// // //               {["bride", "groom"].map((type) => (
// // //                 <motion.div
// // //                   key={type}
// // //                   whileHover={{ y: -8, scale: 1.05 }}
// // //                   transition={{ type: "spring", stiffness: 300 }}
// // //                   onClick={() => handleSearch(type)}
// // //                   className="cursor-pointer border border-yellow-500/50 bg-gradient-to-br from-gray-800/40 to-gray-900/40 px-8 py-6 rounded-2xl shadow-md hover:shadow-xl flex flex-col items-center"
// // //                 >
// // //                   <div className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center overflow-hidden rounded-full border-2 border-yellow-400/40">
// // //                     <img
// // //                       src={`/${type}.png`}
// // //                       alt={type}
// // //                       className="w-full h-full object-cover rounded-full"
// // //                     />
// // //                   </div>
// // //                   <span className="mt-4 text-base sm:text-lg font-semibold text-gray-100 capitalize">
// // //                     {type}
// // //                   </span>
// // //                 </motion.div>
// // //               ))}
// // //             </div>

// // //             {/* CTA */}
// // //             <motion.button
// // //               whileHover={{ scale: 1.05, y: -2 }}
// // //               onClick={handleShowAll}
// // //               className="mt-12 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-12 py-4 rounded-xl text-lg sm:text-xl font-bold shadow-md hover:shadow-lg transition-all"
// // //             >
// // //               View All Ads
// // //             </motion.button>
// // //           </motion.div>
// // //         </div>

// // //         {/* Tagline */}
// // //         <div className="bg-black/60 backdrop-blur-md text-center py-8 border-t border-b border-yellow-500/50">
// // //           <h2 className="text-1xl sm:text-2xl font-serif font-bold uppercase tracking-wide text-yellow-100 drop-shadow-md">
// // //             Sri Lanka’s Most Trusted Matrimonial Platform
// // //           </h2>
// // //         </div>

// // //         {/* Features */}
// // //         <div className="bg-black/60 backdrop-blur-md py-16 grid grid-cols-1 sm:grid-cols-3 gap-10 px-8 sm:px-20">
// // //           {[
// // //             { icon: <Users size={40} />, text: "7-Day Reliable Support" },
// // //             { icon: <ShieldCheck size={40} />, text: "Privacy & Security Focused" },
// // //             { icon: <Heart size={40} />, text: "Genuine Matrimony Ads" },
// // //           ].map((feature, i) => (
// // //             <motion.div
// // //               key={i}
// // //               whileHover={{ y: -6 }}
// // //               className="border border-yellow-500/50 bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-8 rounded-2xl shadow-md hover:shadow-xl"
// // //             >
// // //               <div className="text-yellow-400 mb-4">{feature.icon}</div>
// // //               <p className="text-lg font-semibold text-gray-200">{feature.text}</p>
// // //             </motion.div>
// // //           ))}
// // //         </div>

// // //         {/* Footer */}
// // //         <div className="bg-black/70 backdrop-blur-md text-center p-6 text-sm border-t border-yellow-500/50">
// // //           <p className="text-gray-300">
// // //             © සිකුරුහතේ.lk | No 1 Online Matrimony Service in Sri Lanka | Call 076-9260417
// // //           </p>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }


// // // // "use client";

// // // // import { useRouter } from "next/navigation";
// // // // import { motion } from "framer-motion";
// // // // import { ShieldCheck, Users, Heart } from "lucide-react";

// // // // export default function MatrimonyLandingPage() {
// // // //   const router = useRouter();

// // // //   const handleSearch = (type: string) => {
// // // //     router.push(`/results?lookingFor=${type}`);
// // // //   };

// // // //   const handleShowAll = () => {
// // // //     router.push("/results");
// // // //   };

// // // //   return (
// // // //     <div
// // // //       className="min-h-screen flex flex-col font-sans text-gray-100 bg-cover bg-center bg-no-repeat"
// // // //       style={{ backgroundImage: "url('/background.png')" }}
// // // //     >
// // // //       {/* Overlay */}
// // // //       <div className="min-h-screen w-full bg-black/40 flex flex-col">
        
// // // //         {/* Hero */}
// // // //         <div className="flex-1 flex justify-center items-center py-16 px-6">
// // // //           <motion.div
// // // //             initial={{ opacity: 0, y: 50 }}
// // // //             animate={{ opacity: 1, y: 0 }}
// // // //             transition={{ duration: 0.8 }}
// // // //             className="bg-black/70 backdrop-blur-xl border border-yellow-500/50 rounded-3xl p-10 sm:p-14 shadow-2xl max-w-2xl w-full text-center"
// // // //           >
// // // //             {/* Logo */}
// // // //             <motion.div
// // // //               whileHover={{ scale: 1.05 }}
// // // //               className="mb-10 relative"
// // // //             >
// // // //               <div className="absolute inset-0 bg-gradient-radial from-yellow-400/20 via-transparent to-transparent rounded-full blur-2xl" />
// // // //               <img
// // // //                 src="/home.png"
// // // //                 alt="සිකුරු හතේ මංගල යෝජනා"
// // // //                 className="relative mx-auto w-48 sm:w-56 drop-shadow-2xl"
// // // //               />
// // // //             </motion.div>

// // // //             {/* Heading */}
// // // //             <h1 className="text-3xl sm:text-4xl font-serif font-bold text-yellow-400 tracking-wide uppercase drop-shadow-md">
// // // //               All you need is love
// // // //             </h1>

// // // //             {/* Options */}
// // // //             <div className="flex justify-center gap-10 sm:gap-14 mt-12">
// // // //               {["bride", "groom"].map((type) => (
// // // //                 <motion.div
// // // //                   key={type}
// // // //                   whileHover={{ y: -8, scale: 1.05 }}
// // // //                   transition={{ type: "spring", stiffness: 300 }}
// // // //                   onClick={() => handleSearch(type)}
// // // //                   className="cursor-pointer border border-yellow-500/50 bg-gradient-to-br from-gray-800/40 to-gray-900/40 px-8 py-6 rounded-2xl shadow-md hover:shadow-xl flex flex-col items-center"
// // // //                 >
// // // //                   <div className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center overflow-hidden rounded-full border-2 border-yellow-400/40">
// // // //                     <img
// // // //                       src={`/${type}.png`}
// // // //                       alt={type}
// // // //                       className="w-full h-full object-cover rounded-full"
// // // //                     />
// // // //                   </div>
// // // //                   <span className="mt-4 text-lg sm:text-xl font-semibold text-gray-100 capitalize">
// // // //                     {type}
// // // //                   </span>
// // // //                 </motion.div>
// // // //               ))}
// // // //             </div>

// // // //             {/* CTA */}
// // // //             <motion.button
// // // //               whileHover={{ scale: 1.05, y: -2 }}
// // // //               onClick={handleShowAll}
// // // //               className="mt-12 bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900 px-12 py-4 rounded-xl text-lg sm:text-xl font-bold shadow-md hover:shadow-lg transition-all"
// // // //             >
// // // //               View All Ads
// // // //             </motion.button>
// // // //           </motion.div>
// // // //         </div>

// // // //         {/* Tagline */}
// // // //         <div className="bg-black/60 backdrop-blur-md text-center py-8 border-t border-b border-yellow-500/50">
// // // //           <h2 className="text-2xl sm:text-3xl font-serif font-bold uppercase tracking-wide text-yellow-100 drop-shadow-md">
// // // //             Sri Lanka’s Most Trusted Matrimonial Platform
// // // //           </h2>
// // // //         </div>

// // // //         {/* Features */}
// // // //         <div className="bg-black/60 backdrop-blur-md py-16 grid grid-cols-1 sm:grid-cols-3 gap-10 px-8 sm:px-20">
// // // //           {[
// // // //             { icon: <Users size={40} />, text: "7-Day Reliable Support" },
// // // //             { icon: <ShieldCheck size={40} />, text: "Privacy & Security Focused" },
// // // //             { icon: <Heart size={40} />, text: "Genuine Matrimony Ads" },
// // // //           ].map((feature, i) => (
// // // //             <motion.div
// // // //               key={i}
// // // //               whileHover={{ y: -6 }}
// // // //               className="border border-yellow-500/50 bg-gradient-to-br from-gray-800/40 to-gray-900/40 p-8 rounded-2xl shadow-md hover:shadow-xl"
// // // //             >
// // // //               <div className="text-yellow-400 mb-4">{feature.icon}</div>
// // // //               <p className="text-lg font-semibold text-gray-200">{feature.text}</p>
// // // //             </motion.div>
// // // //           ))}
// // // //         </div>

// // // //         {/* Footer */}
// // // //         <div className="bg-black/70 backdrop-blur-md text-center p-6 text-sm border-t border-yellow-500/50">
// // // //           <p className="text-gray-300">
// // // //             © සිකුරුහතේ.lk | No 1 Online Matrimony Service in Sri Lanka | Call 076-9260417
// // // //           </p>
// // // //         </div>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }


// // // // // "use client";

// // // // // import { useRouter } from "next/navigation";

// // // // // export default function MatrimonyLandingPage() {
// // // // //   const router = useRouter();

// // // // //   const handleSearch = (type: string) => {
// // // // //     router.push(`/results?lookingFor=${type}`);
// // // // //   };

// // // // //   const handleShowAll = () => {
// // // // //     router.push("/results");
// // // // //   };

// // // // //   return (
// // // // //     <div
// // // // //       className="min-h-screen flex flex-col font-serif text-gray-100 bg-cover bg-center bg-no-repeat"
// // // // //       style={{ backgroundImage: "url('/background.png')", maxHeight: "800px" }}
// // // // //     >
// // // // //       {/* Overlay for dimming background */}
// // // // //       <div className="min-h-screen w-full bg-black/30 flex flex-col">
        
// // // // //         {/* Hero Section */}
// // // // //         <div className="flex-1 flex justify-center items-center py-12 px-4 sm:py-16">
// // // // //           <div className="bg-black/60 backdrop-blur-lg border border-[#FFD700]/80 rounded-2xl p-8 sm:p-12 shadow-xl hover:shadow-2xl transition-all duration-500 max-w-lg w-full">
            
// // // // //             {/* Logo */}
// // // // //             <div className="relative mb-10">
// // // // //               <div className="absolute inset-0 bg-gradient-radial from-yellow-200/30 via-transparent to-transparent rounded-full blur-2xl" />
// // // // //               <img
// // // // //                 src="/home.png"
// // // // //                 alt="සිකුරු හතේ මංගල යෝජනා"
// // // // //                 className="relative mx-auto w-48 sm:w-56 md:w-64 mb-8 drop-shadow-2xl transform hover:scale-110 transition duration-300"
// // // // //                 aria-label="Sikuru Hate Matrimony Logo"
// // // // //               />
// // // // //             </div>

// // // // //             {/* Heading */}
// // // // //             <div className="flex justify-center mt-6">
// // // // //               <h1 className="text-3xl sm:text-4xl font-bold tracking-wide uppercase text-center text-[#FFD700] drop-shadow-md">
// // // // //                 I am looking for
// // // // //               </h1>
// // // // //             </div>

// // // // //             {/* Search Options */}
// // // // //             <div className="flex justify-center gap-8 sm:gap-12 mt-10">
// // // // //               {/* Bride */}
// // // // //               <div
// // // // //                 onClick={() => handleSearch("bride")}
// // // // //                 className="cursor-pointer border border-[#FFD700]/80 bg-gradient-to-br from-gray-800/20 to-gray-900/20 px-8 py-6 rounded-xl hover:bg-gradient-to-br hover:from-yellow-200/20 hover:to-yellow-400/20 transition-all duration-300 flex flex-col items-center shadow-lg hover:shadow-xl hover:-translate-y-2"
// // // // //                 role="button"
// // // // //                 aria-label="Search for a Bride"
// // // // //               >
// // // // //                 <div className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center overflow-hidden rounded-full border-2 border-[#FFD700]/50">
// // // // //                   <img
// // // // //                     src="/bride.png"
// // // // //                     alt="Bride"
// // // // //                     className="w-full h-full object-cover rounded-full"
// // // // //                   />
// // // // //                 </div>
// // // // //                 <span className="mt-4 text-lg sm:text-xl font-semibold text-gray-100">Bride</span>
// // // // //               </div>

// // // // //               {/* Groom */}
// // // // //               <div
// // // // //                 onClick={() => handleSearch("groom")}
// // // // //                 className="cursor-pointer border border-[#FFD700]/80 bg-gradient-to-br from-gray-800/20 to-gray-900/20 px-8 py-6 rounded-xl hover:bg-gradient-to-br hover:from-yellow-200/20 hover:to-yellow-400/20 transition-all duration-300 flex flex-col items-center shadow-lg hover:shadow-xl hover:-translate-y-2"
// // // // //                 role="button"
// // // // //                 aria-label="Search for a Groom"
// // // // //               >
// // // // //                 <div className="w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center overflow-hidden rounded-full border-2 border-[#FFD700]/50">
// // // // //                   <img
// // // // //                     src="/groom.png"
// // // // //                     alt="Groom"
// // // // //                     className="w-full h-full object-cover rounded-full"
// // // // //                   />
// // // // //                 </div>
// // // // //                 <span className="mt-4 text-lg sm:text-xl font-semibold text-gray-100">Groom</span>
// // // // //               </div>
// // // // //             </div>

// // // // //             {/* Show All */}
// // // // //             <div className="flex justify-center">
// // // // //               <button
// // // // //                 onClick={handleShowAll}
// // // // //                 className="mt-10 sm:mt-12 bg-gradient-to-r from-[#FFD700]/90 to-[#FFA500]/90 text-gray-900 px-12 py-4 rounded-xl text-lg sm:text-xl font-bold hover:bg-gradient-to-r hover:from-[#FFA500] hover:to-[#FFD700] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
// // // // //                 aria-label="View All Matrimony Ads"
// // // // //               >
// // // // //                 View All Ads
// // // // //               </button>
// // // // //             </div>
// // // // //           </div>
// // // // //         </div>

// // // // //         {/* Headline / Divider */}
// // // // //         <div className="bg-black/50 backdrop-blur-md text-center p-6 sm:p-8 border-t border-b border-[#FFD700]/80">
// // // // //           <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-widest text-gray-100 drop-shadow-md">
// // // // //             Sri Lanka’s Most Trusted Matrimonial Platform
// // // // //           </h2>
// // // // //         </div>

// // // // //         {/* Features */}
// // // // //         <div className="bg-black/50 backdrop-blur-md py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 text-center px-6 sm:px-16">
// // // // //           <div className="border border-[#FFD700]/80 bg-gradient-to-br from-gray-800/20 to-gray-900/20 p-8 rounded-xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
// // // // //             <span className="block text-4xl">👤</span>
// // // // //             <p className="mt-4 text-base sm:text-lg font-semibold">7-Day Reliable Support</p>
// // // // //           </div>
// // // // //           <div className="border border-[#FFD700]/80 bg-gradient-to-br from-gray-800/20 to-gray-900/20 p-8 rounded-xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
// // // // //             <span className="block text-4xl">🔒</span>
// // // // //             <p className="mt-4 text-base sm:text-lg font-semibold">Privacy & Security Focused</p>
// // // // //           </div>
// // // // //           <div className="border border-[#FFD700]/80 bg-gradient-to-br from-gray-800/20 to-gray-900/20 p-8 rounded-xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
// // // // //             <span className="block text-4xl">💍</span>
// // // // //             <p className="mt-4 text-base sm:text-lg font-semibold">Genuine Matrimony Ads</p>
// // // // //           </div>
// // // // //         </div>

// // // // //         {/* Footer */}
// // // // //         <div className="bg-black/50 backdrop-blur-md text-center p-6 text-sm border-t border-[#FFD700]/80">
// // // // //           <p>
// // // // //             © සිකුරු හතේ | No 1 Privacy-Focused Online Matrimony Service in Sri Lanka | Call 0112 824 814
// // // // //           </p>
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // // "use client";

// // // // // // import { useRouter } from "next/navigation";

// // // // // // export default function MatrimonyLandingPage() {
// // // // // //   const router = useRouter();

// // // // // //   const handleSearch = (type: string) => {
// // // // // //     router.push(`/results?lookingFor=${type}`);
// // // // // //   };

// // // // // //   const handleShowAll = () => {
// // // // // //     router.push("/results");
// // // // // //   };

// // // // // //   return (
// // // // // //     <div
// // // // // //       className="min-h-screen flex flex-col font-serif text-gray-100 bg-cover bg-center bg-no-repeat"
// // // // // //       style={{ backgroundImage: "url('/background.png')", maxHeight: "700px" }}
// // // // // //     >
// // // // // //       {/* Overlay for dimming background */}
// // // // // //       <div className="min-h-screen w-full bg-black/20 flex flex-col">
        
// // // // // //         {/* Hero Section */}
// // // // // //         <div className="flex-1 flex justify-center items-center py-16 px-4">
// // // // // //           <div className="bg-black/50 dark:bg-black/60 backdrop-blur-md border border-[#FFD700] rounded-2xl p-10 shadow-lg hover:shadow-2xl transition-all duration-300 max-w-xl w-full">
            
// // // // // //             {/* Logo */}
// // // // // //             <div className="relative mb-8">
// // // // // //               <div className="absolute inset-0 bg-gradient-radial from-blue-200/40 via-transparent to-transparent rounded-full blur-3xl" />
// // // // // //               <img
// // // // // //                 src="/home.png"
// // // // // //                 alt="සිකුරු හතේ මංගල යෝජනා"
// // // // // //                 className="relative mx-auto w-36 sm:w-40 md:w-44 mb-6 drop-shadow-xl transform hover:scale-105 transition duration-300"
// // // // // //               />
// // // // // //             </div>

// // // // // //         {/* Heading */}
// // // // // //             <div className="flex justify-center mt-8">
// // // // // //               <p className="text-2xl font-bold tracking-wide uppercase text-center text-[#FFD700]">
// // // // // //                 I am looking for a
// // // // // //               </p>
// // // // // //             </div>
// // // // // // {/* Search Options */}
// // // // // // <div className="flex justify-center gap-6 sm:gap-10 mt-8">
// // // // // //   {/* Bride */}
// // // // // //   <div
// // // // // //     onClick={() => handleSearch("bride")}
// // // // // //     className="cursor-pointer border border-[#FFD700] px-6 py-4 rounded-xl hover:bg-gray-100/20 dark:hover:bg-gray-800/50 transition flex flex-col items-center shadow-md hover:shadow-lg hover:-translate-y-1 duration-200"
// // // // // //   >
// // // // // //     <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center overflow-hidden rounded-full">
// // // // // //       <img
// // // // // //         src="/bride.png"
// // // // // //         alt="Bride"
// // // // // //         className="w-full h-full object-cover rounded-full"
// // // // // //       />
// // // // // //     </div>
// // // // // //     <span className="mt-3 text-base font-medium">Bride</span>
// // // // // //   </div>

// // // // // //   {/* Groom */}
// // // // // //   <div
// // // // // //     onClick={() => handleSearch("groom")}
// // // // // //     className="cursor-pointer border border-[#FFD700] px-6 py-4 rounded-xl hover:bg-gray-100/20 dark:hover:bg-gray-800/50 transition flex flex-col items-center shadow-md hover:shadow-lg hover:-translate-y-1 duration-200"
// // // // // //   >
// // // // // //     <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center overflow-hidden rounded-full">
// // // // // //       <img
// // // // // //         src="/groom.png"
// // // // // //         alt="Groom"
// // // // // //         className="w-full h-full object-cover rounded-full"
// // // // // //       />
// // // // // //     </div>
// // // // // //     <span className="mt-3 text-base font-medium">Groom</span>
// // // // // //   </div>
// // // // // // </div>

// // // // // //             {/* Show All */}
// // // // // //             <div className="flex justify-center">
// // // // // //               <button
// // // // // //                 onClick={handleShowAll}
// // // // // //                 className="mt-8 sm:mt-10 border-2 border-[#FFD700] text-[#FFD700] px-10 py-3 rounded-xl text-lg font-semibold hover:bg-[#FFD700] hover:text-white transition duration-200 shadow-md hover:shadow-lg"
// // // // // //               >
// // // // // //                 View All Ads
// // // // // //               </button>
// // // // // //             </div>
// // // // // //           </div>
// // // // // //         </div>

// // // // // //         {/* Headline / Divider */}
// // // // // //         <div className="bg-black/40 dark:bg-black/30 text-center p-6 sm:p-8 border-t border-b border-[#FFD700] backdrop-blur-md">
// // // // // //           <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-wider">
// // // // // //             Sri Lanka’s Most Trusted Matrimonial Platform
// // // // // //           </h2>
// // // // // //         </div>

// // // // // //         {/* Features */}
// // // // // //         <div className="bg-black/40 dark:bg-black/30 backdrop-blur-md py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center px-6 sm:px-12">
// // // // // //           <div className="border border-[#FFD700] p-6 rounded-xl hover:shadow-md hover:-translate-y-1 transition duration-200">
// // // // // //             <span className="block text-3xl">👤</span>
// // // // // //             <p className="mt-3 text-sm font-medium">7-Day Reliable Support</p>
// // // // // //           </div>
// // // // // //           <div className="border border-[#FFD700] p-6 rounded-xl hover:shadow-md hover:-translate-y-1 transition duration-200">
// // // // // //             <span className="block text-3xl">🔒</span>
// // // // // //             <p className="mt-3 text-sm font-medium">Privacy & Security Focused</p>
// // // // // //           </div>
// // // // // //           <div className="border border-[#FFD700] p-6 rounded-xl hover:shadow-md hover:-translate-y-1 transition duration-200">
// // // // // //             <span className="block text-3xl">💍</span>
// // // // // //             <p className="mt-3 text-sm font-medium">Genuine Matrimony Ads</p>
// // // // // //           </div>
// // // // // //         </div>

// // // // // //         {/* Footer */}
// // // // // //         <div className="bg-black/40 dark:bg-black/30 backdrop-blur-md text-center p-5 text-xs border-t border-[#FFD700]">
// // // // // //           <p>
// // // // // //             © සිකුරු හතේ | No 1 Privacy-Focused Online Matrimony Service in Sri Lanka | Call 0112 824 814
// // // // // //           </p>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // // // "use client";

// // // // // // // import { useRouter } from "next/navigation";

// // // // // // // export default function MatrimonyLandingPage() {
// // // // // // //   const router = useRouter();

// // // // // // //   const handleSearch = (type: string) => {
// // // // // // //     router.push(`/results?lookingFor=${type}`);
// // // // // // //   };

// // // // // // //   const handleShowAll = () => {
// // // // // // //     router.push("/results");
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div
// // // // // // //       className="min-h-screen flex flex-col font-serif text-gray-100 bg-cover bg-center bg-no-repeat"
// // // // // // //       style={{ backgroundImage: "url('/background.png')", maxHeight: "700px" }}
// // // // // // //     >
// // // // // // //       {/* Overlay for dimming background */}
// // // // // // //       <div className="min-h-screen w-full bg-black/20 flex flex-col">
        
// // // // // // //         {/* Hero Section */}
// // // // // // //         <div className="flex-1 flex justify-center items-center py-16 px-4">
// // // // // // //           <div className="bg-black/50 dark:bg-black/60 backdrop-blur-md border border-gray-300 dark:border-gray-700 rounded-2xl p-10 shadow-lg hover:shadow-2xl transition-all duration-300 max-w-xl w-full">
            
// // // // // // //             {/* Logo */}
// // // // // // //             {/* <div className="relative mb-6"> */}
// // // // // // //               <div className="absolute inset-0 bg-gradient-radial from-blue-200/40 via-transparent to-transparent rounded-full blur-3xl" />
// // // // // // //               <img
// // // // // // //                 src="/home.png"
// // // // // // //                 alt="සිකුරු හතේ මංගල යෝජනා"
// // // // // // //                 className="relative mx-auto w-48 sm:w-56 md:w-64 mb-6 drop-shadow-xl transform hover:scale-105 transition duration-300"
// // // // // // //               />
// // // // // // //             {/* </div> */}

// // // // // // //             {/* Heading */}
// // // // // // //             <div className="flex justify-center">
// // // // // // //             <p className="mt-2 text-xl font-bold tracking-wide uppercase border-b border-gray-400 dark:border-gray-600 pb-3">
// // // // // // //               I am looking for a
// // // // // // //             </p>
// // // // // // //             </div>

// // // // // // //             {/* Search Options */}
// // // // // // //             <div className="flex justify-center gap-6 sm:gap-10 mt-8">
// // // // // // //               {/* Bride */}
// // // // // // //               <div
// // // // // // //                 onClick={() => handleSearch("bride")}
// // // // // // //                 className="cursor-pointer border border-gray-400 px-6 py-4 rounded-xl hover:bg-gray-100/20 dark:hover:bg-gray-800/50 transition flex flex-col items-center shadow-md hover:shadow-lg hover:-translate-y-1 duration-200"
// // // // // // //               >
// // // // // // //                 <img
// // // // // // //                   src="/bride.png"
// // // // // // //                   alt="Bride"
// // // // // // //                   className="w-20 h-20 object-contain mb-2 sm:mb-3"
// // // // // // //                 />
// // // // // // //                 <span className="mt-1 text-base font-medium">Bride</span>
// // // // // // //               </div>

// // // // // // //               {/* Groom */}
// // // // // // //               <div
// // // // // // //                 onClick={() => handleSearch("groom")}
// // // // // // //                 className="cursor-pointer border border-gray-400 px-6 py-4 rounded-xl hover:bg-gray-100/20 dark:hover:bg-gray-800/50 transition flex flex-col items-center shadow-md hover:shadow-lg hover:-translate-y-1 duration-200"
// // // // // // //               >
// // // // // // //                 <img
// // // // // // //                   src="/groom.png"
// // // // // // //                   alt="Groom"
// // // // // // //                   className="w-20 h-20 object-contain mb-2 sm:mb-3"
// // // // // // //                 />
// // // // // // //                 <span className="mt-1 text-base font-medium">Groom</span>
// // // // // // //               </div>
// // // // // // //             </div>

// // // // // // //             {/* Show All */}
// // // // // // //             <div className="flex justify-center">
// // // // // // //             <button
// // // // // // //               onClick={handleShowAll}
// // // // // // //               // className="mt-8 sm:mt-10 border-2 border-blue-600 text-blue-600 px-10 py-3 rounded-xl text-lg font-semibold hover:bg-blue-600 hover:text-white transition duration-200 shadow-md hover:shadow-lg"
// // // // // // //             className="mt-8 sm:mt-10 border-2 border-[#FFD700] text-[#FFD700] px-10 py-3 rounded-xl text-lg font-semibold hover:bg-[#FFD700] hover:text-white transition duration-200 shadow-md hover:shadow-lg"
// // // // // // //             >
// // // // // // //               View All Ads
// // // // // // //             </button>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //         </div>

// // // // // // //         {/* Headline / Divider */}
// // // // // // //         <div className="bg-black/40 dark:bg-black/30 text-center p-6 sm:p-8 border-t border-b border-gray-400 dark:border-gray-700 backdrop-blur-md">
// // // // // // //           <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-wider">
// // // // // // //             Sri Lanka’s Most Trusted Matrimonial Platform
// // // // // // //           </h2>
// // // // // // //         </div>

// // // // // // //         {/* Features */}
// // // // // // //         <div className="bg-black/40 dark:bg-black/30 backdrop-blur-md py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center px-6 sm:px-12">
// // // // // // //           <div className="border border-gray-400 dark:border-gray-700 p-6 rounded-xl hover:shadow-md hover:-translate-y-1 transition duration-200">
// // // // // // //             <span className="block text-3xl">👤</span>
// // // // // // //             <p className="mt-3 text-sm font-medium">7-Day Reliable Support</p>
// // // // // // //           </div>
// // // // // // //           <div className="border border-gray-400 dark:border-gray-700 p-6 rounded-xl hover:shadow-md hover:-translate-y-1 transition duration-200">
// // // // // // //             <span className="block text-3xl">🔒</span>
// // // // // // //             <p className="mt-3 text-sm font-medium">Privacy & Security Focused</p>
// // // // // // //           </div>
// // // // // // //           <div className="border border-gray-400 dark:border-gray-700 p-6 rounded-xl hover:shadow-md hover:-translate-y-1 transition duration-200">
// // // // // // //             <span className="block text-3xl">💍</span>
// // // // // // //             <p className="mt-3 text-sm font-medium">Genuine Matrimony Ads</p>
// // // // // // //           </div>
// // // // // // //         </div>

// // // // // // //         {/* Footer */}
// // // // // // //         <div className="bg-black/40 dark:bg-black/30 backdrop-blur-md text-center p-5 text-xs border-t border-gray-400 dark:border-gray-700">
// // // // // // //           <p>
// // // // // // //             © සිකුරු හතේ | No 1 Privacy-Focused Online Matrimony Service in Sri Lanka | Call 0112 824 814
// // // // // // //           </p>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }


// // // // // // // "use client";

// // // // // // // import { useRouter } from "next/navigation";

// // // // // // // export default function MatrimonyLandingPage() {
// // // // // // //   const router = useRouter();

// // // // // // //   const handleSearch = (type: string) => {
// // // // // // //     router.push(`/results?lookingFor=${type}`);
// // // // // // //   };

// // // // // // //   const handleShowAll = () => {
// // // // // // //     router.push("/results");
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div
// // // // // // //       className="min-h-screen flex flex-col font-serif text-gray-900 dark:text-gray-100 bg-cover bg-center bg-no-repeat"
// // // // // // //       style={{ backgroundImage: "url('/background.png')", maxHeight: "700px" }} // Add your background image path here
// // // // // // //     >
// // // // // // //       {/* Overlay for slightly dimming background for better readability */}
// // // // // // //       <div className="min-h-screen w-full bg-black/20 dark:bg-black/40">
// // // // // // //         {/* Hero Section */}
// // // // // // //         <div className="relative flex-1 flex justify-center items-center text-center border-b border-gray-300 dark:border-gray-700 py-16 px-4">
// // // // // // //           <div className="relative flex-1 flex justify-center items-start text-center">
// // // // // // //             <div className="bg-[#fffdf6] dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 rounded-2xl p-10 shadow-lg hover:shadow-2xl transition-all duration-300 max-w-xl w-full">

// // // // // // //               {/* Logo */}
// // // // // // //               <div className="relative">
// // // // // // //                 <div className="absolute inset-0 bg-gradient-radial from-blue-200/40 via-transparent to-transparent rounded-full blur-3xl" />
// // // // // // //                 <img
// // // // // // //                   src="/home.png"
// // // // // // //                   alt="සිකුරු හතේ මංගල යෝජනා"
// // // // // // //                   className="relative mx-auto w-48 sm:w-56 md:w-64 mb-8 drop-shadow-xl transform hover:scale-105 transition duration-300"
// // // // // // //                 />
// // // // // // //               </div>

// // // // // // //               {/* Heading */}
// // // // // // //               <p className="mt-2 text-xl font-bold tracking-wide uppercase border-b border-gray-200 dark:border-gray-600 pb-3">
// // // // // // //                 I am looking for a
// // // // // // //               </p>

// // // // // // //               {/* Search Options */}
// // // // // // //               <div className="flex justify-center gap-10 mt-10">
// // // // // // //                 {/* Bride */}
// // // // // // //                 <div
// // // // // // //                   onClick={() => handleSearch("bride")}
// // // // // // //                   className="cursor-pointer border border-gray-400 px-8 py-5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition flex flex-col items-center shadow-md hover:shadow-lg hover:-translate-y-1 duration-200"
// // // // // // //                 >
// // // // // // //                   <img
// // // // // // //                     src="/bride.png"
// // // // // // //                     alt="Bride"
// // // // // // //                     className="w-20 h-20 object-contain mb-3"
// // // // // // //                   />
// // // // // // //                   <span className="mt-1 text-base font-medium">Bride</span>
// // // // // // //                 </div>

// // // // // // //                 {/* Groom */}
// // // // // // //                 <div
// // // // // // //                   onClick={() => handleSearch("groom")}
// // // // // // //                   className="cursor-pointer border border-gray-400 px-8 py-5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition flex flex-col items-center shadow-md hover:shadow-lg hover:-translate-y-1 duration-200"
// // // // // // //                 >
// // // // // // //                   <img
// // // // // // //                     src="/groom.png"
// // // // // // //                     alt="Groom"
// // // // // // //                     className="w-20 h-20 object-contain mb-3"
// // // // // // //                   />
// // // // // // //                   <span className="mt-1 text-base font-medium">Groom</span>
// // // // // // //                 </div>
// // // // // // //               </div>

// // // // // // //               {/* Show All */}
// // // // // // //               <button
// // // // // // //                 onClick={handleShowAll}
// // // // // // //                 className="mt-10 border-2 border-blue-600 text-blue-600 px-10 py-3 rounded-xl text-lg font-semibold hover:bg-blue-600 hover:text-white transition duration-200 shadow-md hover:shadow-lg"
// // // // // // //               >
// // // // // // //                 View All Ads
// // // // // // //               </button>
// // // // // // //             </div>
// // // // // // //           </div>
// // // // // // //         </div>

// // // // // // //         {/* Headline / Divider */}
// // // // // // //         <div className="bg-[#f5f1e6]/90 dark:bg-[#222]/90 text-center p-8 border-t border-b border-gray-300 dark:border-gray-700">
// // // // // // //           <h2 className="text-2xl font-bold uppercase tracking-wider">
// // // // // // //             Sri Lanka’s Most Trusted Matrimonial Platform
// // // // // // //           </h2>
// // // // // // //         </div>

// // // // // // //         {/* Features */}
// // // // // // //         <div className="bg-[#fdfaf3]/90 dark:bg-[#111]/90 py-12 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center px-6">
// // // // // // //           <div className="border border-gray-300 dark:border-gray-700 p-6 rounded-xl hover:shadow-md hover:-translate-y-1 transition duration-200">
// // // // // // //             <span className="block text-3xl">👤</span>
// // // // // // //             <p className="mt-3 text-sm font-medium">7-Day Reliable Support</p>
// // // // // // //           </div>
// // // // // // //           <div className="border border-gray-300 dark:border-gray-700 p-6 rounded-xl hover:shadow-md hover:-translate-y-1 transition duration-200">
// // // // // // //             <span className="block text-3xl">🔒</span>
// // // // // // //             <p className="mt-3 text-sm font-medium">Privacy & Security Focused</p>
// // // // // // //           </div>
// // // // // // //           <div className="border border-gray-300 dark:border-gray-700 p-6 rounded-xl hover:shadow-md hover:-translate-y-1 transition duration-200">
// // // // // // //             <span className="block text-3xl">💍</span>
// // // // // // //             <p className="mt-3 text-sm font-medium">Genuine Matrimony Ads</p>
// // // // // // //           </div>
// // // // // // //         </div>

// // // // // // //         {/* Footer */}
// // // // // // //         <div className="bg-[#f5f1e6]/90 dark:bg-[#222]/90 text-center p-5 text-xs border-t border-gray-300 dark:border-gray-700">
// // // // // // //           <p>
// // // // // // //             © සිකුරු හතේ | No 1 Privacy-Focused Online Matrimony Service in Sri Lanka | Call 0112 824 814
// // // // // // //           </p>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }


// // // // // // // "use client";

// // // // // // // import { useRouter } from "next/navigation";

// // // // // // // export default function MatrimonyLandingPage() {
// // // // // // //   const router = useRouter();

// // // // // // //   const handleSearch = (type: string) => {
// // // // // // //     router.push(`/results?lookingFor=${type}`);
// // // // // // //   };

// // // // // // //   const handleShowAll = () => {
// // // // // // //     router.push("/results");
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div className="min-h-screen flex flex-col font-serif bg-[#fdfaf3] dark:bg-[#111] text-gray-900 dark:text-gray-100">

// // // // // // //       {/* Hero Section */}
// // // // // // //       <div className="relative flex-1 flex justify-center items-center text-center border-b border-gray-300 dark:border-gray-700 py-16 px-4">
// // // // // // //         <div className="relative flex-1 flex justify-center items-start text-center">

// // // // // // //           <div className="bg-[#fffdf6] dark:bg-[#1a1a1a] border border-gray-300 dark:border-gray-700 rounded-2xl p-10 shadow-lg hover:shadow-2xl transition-all duration-300 max-w-xl w-full">

// // // // // // //             {/* Logo */}
// // // // // // //             <div className="relative">
// // // // // // //               <div className="absolute inset-0 bg-gradient-radial from-blue-200/40 via-transparent to-transparent rounded-full blur-3xl" />
// // // // // // //               <img
// // // // // // //                 src="/home.png"
// // // // // // //                 alt="සිකුරු හතේ මංගල යෝජනා"
// // // // // // //                 className="relative mx-auto w-48 sm:w-56 md:w-64 mb-8 drop-shadow-xl transform hover:scale-105 transition duration-300"
// // // // // // //               />
// // // // // // //             </div>

// // // // // // //             {/* Heading */}
// // // // // // //             <p className="mt-2 text-xl font-bold tracking-wide uppercase border-b border-gray-200 dark:border-gray-600 pb-3">
// // // // // // //               I am looking for a
// // // // // // //             </p>

// // // // // // //             {/* Search Options */}
// // // // // // //             <div className="flex justify-center gap-10 mt-10">
// // // // // // //               {/* Bride */}
// // // // // // //               <div
// // // // // // //                 onClick={() => handleSearch("bride")}
// // // // // // //                 className="cursor-pointer border border-gray-400 px-8 py-5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition flex flex-col items-center shadow-md hover:shadow-lg hover:-translate-y-1 duration-200"
// // // // // // //               >
// // // // // // //                 <img
// // // // // // //                   src="/bride.png"
// // // // // // //                   alt="Bride"
// // // // // // //                   className="w-20 h-20 object-contain mb-3"
// // // // // // //                 />
// // // // // // //                 <span className="mt-1 text-base font-medium">Bride</span>
// // // // // // //               </div>

// // // // // // //               {/* Groom */}
// // // // // // //               <div
// // // // // // //                 onClick={() => handleSearch("groom")}
// // // // // // //                 className="cursor-pointer border border-gray-400 px-8 py-5 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition flex flex-col items-center shadow-md hover:shadow-lg hover:-translate-y-1 duration-200"
// // // // // // //               >
// // // // // // //                 <img
// // // // // // //                   src="/groom.png"
// // // // // // //                   alt="Groom"
// // // // // // //                   className="w-20 h-20 object-contain mb-3"
// // // // // // //                 />
// // // // // // //                 <span className="mt-1 text-base font-medium">Groom</span>
// // // // // // //               </div>
// // // // // // //             </div>

// // // // // // //             {/* Show All */}
// // // // // // //             <button
// // // // // // //               onClick={handleShowAll}
// // // // // // //               className="mt-10 border-2 border-blue-600 text-blue-600 px-10 py-3 rounded-xl text-lg font-semibold hover:bg-blue-600 hover:text-white transition duration-200 shadow-md hover:shadow-lg"
// // // // // // //             >
// // // // // // //               View All Ads
// // // // // // //             </button>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       {/* Headline / Divider */}
// // // // // // //       <div className="bg-[#f5f1e6] dark:bg-[#222] text-center p-8 border-t border-b border-gray-300 dark:border-gray-700">
// // // // // // //         <h2 className="text-2xl font-bold uppercase tracking-wider">
// // // // // // //           Sri Lanka’s Most Trusted Matrimonial Platform
// // // // // // //         </h2>
// // // // // // //       </div>

// // // // // // //       {/* Features */}
// // // // // // //       <div className="bg-[#fdfaf3] dark:bg-[#111] py-12 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center px-6">
// // // // // // //         <div className="border border-gray-300 dark:border-gray-700 p-6 rounded-xl hover:shadow-md hover:-translate-y-1 transition duration-200">
// // // // // // //           <span className="block text-3xl">👤</span>
// // // // // // //           <p className="mt-3 text-sm font-medium">7-Day Reliable Support</p>
// // // // // // //         </div>
// // // // // // //         <div className="border border-gray-300 dark:border-gray-700 p-6 rounded-xl hover:shadow-md hover:-translate-y-1 transition duration-200">
// // // // // // //           <span className="block text-3xl">🔒</span>
// // // // // // //           <p className="mt-3 text-sm font-medium">Privacy & Security Focused</p>
// // // // // // //         </div>
// // // // // // //         <div className="border border-gray-300 dark:border-gray-700 p-6 rounded-xl hover:shadow-md hover:-translate-y-1 transition duration-200">
// // // // // // //           <span className="block text-3xl">💍</span>
// // // // // // //           <p className="mt-3 text-sm font-medium">Genuine Matrimony Ads</p>
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       {/* Footer */}
// // // // // // //       <div className="bg-[#f5f1e6] dark:bg-[#222] text-center p-5 text-xs border-t border-gray-300 dark:border-gray-700">
// // // // // // //         <p>
// // // // // // //           © සිකුරු හතේ | No 1 Privacy-Focused Online Matrimony Service in Sri Lanka | Call 0112 824 814
// // // // // // //         </p>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }

// // // // // // // // "use client";

// // // // // // // import { useRouter } from "next/navigation";

// // // // // // // export default function MatrimonyLandingPage() {
// // // // // // //   const router = useRouter();

// // // // // // //   const handleSearch = (type: string) => {
// // // // // // //     router.push(`/results?lookingFor=${type}`);
// // // // // // //   };

// // // // // // //   const handleShowAll = () => {
// // // // // // //     router.push("/results");
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div className="min-h-screen flex flex-col font-serif bg-[#fdfaf3] dark:bg-[#111] text-gray-900 dark:text-gray-100">

// // // // // // //       {/* Hero Section */}
// // // // // // //       <div className="relative flex-1 flex justify-center items-center text-center border-b border-gray-400 dark:border-gray-700 py-12">
// // // // // // //         {/* <div className="relative p-4 w-full max-w-2xl"> */}
// // // // // // //         <div className="relative flex-1 flex justify-center items-start text-center py-0">

// // // // // // //           <div className="bg-[#fffdf6] dark:bg-[#1a1a1a] border border-gray-400 dark:border-gray-700 rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-200">

// // // // // // //             {/* Logo */}
// // // // // // //             <img
// // // // // // //               src="/home.png"
// // // // // // //               alt="සිකුරු හතේ මංගල යෝජනා"
// // // // // // //               className="mx-auto w-100 mb-4"
// // // // // // //             />

// // // // // // //             {/* Heading */}
// // // // // // //             <p className="mt-3 text-base font-bold tracking-wide uppercase border-b border-gray-200 dark:border-gray-600 pb-2">
// // // // // // //               I am looking for a
// // // // // // //             </p>

// // // // // // //             {/* Search Options */}
// // // // // // //             <div className="flex justify-center gap-6 mt-6">
// // // // // // //               {/* Bride */}
// // // // // // //               <div
// // // // // // //                 onClick={() => handleSearch("bride")}
// // // // // // //                 className="cursor-pointer border border-gray-500 px-6 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition flex flex-col items-center shadow-sm hover:shadow-md"
// // // // // // //               >
// // // // // // //                 <img
// // // // // // //                   src="/bride.png"
// // // // // // //                   alt="Bride"
// // // // // // //                   className="w-16 h-16 object-contain mb-2"
// // // // // // //                 />
// // // // // // //                 <span className="mt-1 text-sm font-medium">Bride</span>
// // // // // // //               </div>

// // // // // // //               {/* Groom */}
// // // // // // //               <div
// // // // // // //                 onClick={() => handleSearch("groom")}
// // // // // // //                 className="cursor-pointer border border-gray-500 px-6 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition flex flex-col items-center shadow-sm hover:shadow-md"
// // // // // // //               >
// // // // // // //                 <img
// // // // // // //                   src="/groom.png"
// // // // // // //                   alt="Groom"
// // // // // // //                   className="w-16 h-16 object-contain mb-2"
// // // // // // //                 />
// // // // // // //                 <span className="mt-1 text-sm font-medium">Groom</span>
// // // // // // //               </div>
// // // // // // //             </div>

// // // // // // //             {/* Show All */}
// // // // // // //             <button
// // // // // // //               onClick={handleShowAll}
// // // // // // //               className="mt-6 border-2 border-blue-600 text-blue-600 px-6 py-2 rounded-md font-semibold hover:bg-blue-600 hover:text-white transition"
// // // // // // //             >
// // // // // // //               View All Ads
// // // // // // //             </button>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       {/* Headline / Divider */}
// // // // // // //       <div className="bg-[#f5f1e6] dark:bg-[#222] text-center p-6 border-t border-b border-gray-400 dark:border-gray-700">
// // // // // // //         <h2 className="text-xl font-bold uppercase tracking-wider">
// // // // // // //           Sri Lanka’s Most Trusted Matrimonial Platform
// // // // // // //         </h2>
// // // // // // //       </div>

// // // // // // //       {/* Features */}
// // // // // // //       <div className="bg-[#fdfaf3] dark:bg-[#111] py-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center px-6">
// // // // // // //         <div className="border border-gray-400 dark:border-gray-700 p-5 rounded-md hover:shadow-md transition">
// // // // // // //           <span className="block text-2xl font-bold">👤</span>
// // // // // // //           <p className="mt-2 text-sm">7-Day Reliable Support</p>
// // // // // // //         </div>
// // // // // // //         <div className="border border-gray-400 dark:border-gray-700 p-5 rounded-md hover:shadow-md transition">
// // // // // // //           <span className="block text-2xl font-bold">🔒</span>
// // // // // // //           <p className="mt-2 text-sm">Privacy & Security Focused</p>
// // // // // // //         </div>
// // // // // // //         <div className="border border-gray-400 dark:border-gray-700 p-5 rounded-md hover:shadow-md transition">
// // // // // // //           <span className="block text-2xl font-bold">💍</span>
// // // // // // //           <p className="mt-2 text-sm">Genuine Matrimony Ads</p>
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       {/* Footer */}
// // // // // // //       <div className="bg-[#f5f1e6] dark:bg-[#222] text-center p-4 text-xs border-t border-gray-400 dark:border-gray-700">
// // // // // // //         <p>
// // // // // // //           © සිකුරු හතේ | No 1 Privacy-Focused Online Matrimony Service in Sri Lanka | Call 0112 824 814
// // // // // // //         </p>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }



// // // // // // // "use client";

// // // // // // // import { useState } from "react";
// // // // // // // import { useRouter } from "next/navigation";

// // // // // // // const states = ["All", "ACT", "NSW", "NT", "QLD", "SA", "TAS", "VIC", "WA"];
// // // // // // // const makes = ["Toyota", "Ford", "Honda"];
// // // // // // // const models = ["Corolla", "Camry"];
// // // // // // // const cities = ["Sydney", "Melbourne"];
// // // // // // // const bodyTypes = ["Sedan", "SUV"];
// // // // // // // const minPrices = ["10000", "20000"];
// // // // // // // const maxPrices = ["50000", "100000"];

// // // // // // // export default function SearchPage() {
// // // // // // //   const router = useRouter();

// // // // // // //   const [activeState, setActiveState] = useState("All");
// // // // // // //   const [make, setMake] = useState("");
// // // // // // //   const [model, setModel] = useState("");
// // // // // // //   const [city, setCity] = useState("");
// // // // // // //   const [bodyType, setBodyType] = useState("");
// // // // // // //   const [minPrice, setMinPrice] = useState("");
// // // // // // //   const [maxPrice, setMaxPrice] = useState("");
// // // // // // //   const [aiSearch, setAiSearch] = useState("");

// // // // // // //   const handleSubmit = () => {
// // // // // // //     const queryParams = new URLSearchParams();
// // // // // // //     if (activeState !== "All") queryParams.append("state", activeState);
// // // // // // //     if (make) queryParams.append("make", make);
// // // // // // //     if (model) queryParams.append("model", model);
// // // // // // //     if (city) queryParams.append("city", city);
// // // // // // //     if (bodyType) queryParams.append("bodyType", bodyType);
// // // // // // //     if (minPrice) queryParams.append("minPrice", minPrice);
// // // // // // //     if (maxPrice) queryParams.append("maxPrice", maxPrice);
// // // // // // //     if (aiSearch) queryParams.append("ai", aiSearch);

// // // // // // //     router.push(`/results?${queryParams.toString()}`);
// // // // // // //   };

// // // // // // //   const handleShowAll = () => router.push("/results");

// // // // // // //   return (
// // // // // // //     <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg mt-10">
      
// // // // // // //       {/* State Tabs */}
// // // // // // //       <div className="flex flex-wrap border-b-2 border-gray-200 dark:border-gray-700 mb-6">
// // // // // // //         {states.map((state) => (
// // // // // // //           <div
// // // // // // //             key={state}
// // // // // // //             className={`px-4 py-2 cursor-pointer font-semibold relative ${
// // // // // // //               activeState === state
// // // // // // //                 ? "text-red-500 dark:text-red-400 after:absolute after:bottom-0 after:left-0 after:w-full after:h-1 after:bg-red-500 dark:after:bg-red-400 after:rounded-t"
// // // // // // //                 : "text-gray-500 dark:text-gray-400"
// // // // // // //             }`}
// // // // // // //             onClick={() => setActiveState(state)}
// // // // // // //           >
// // // // // // //             {state}
// // // // // // //           </div>
// // // // // // //         ))}
// // // // // // //       </div>

// // // // // // //       {/* Filters Grid */}
// // // // // // //       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
// // // // // // //         {[["Make", makes, make, setMake],
// // // // // // //           ["Model", models, model, setModel],
// // // // // // //           ["City", cities, city, setCity],
// // // // // // //           ["Body Type", bodyTypes, bodyType, setBodyType],
// // // // // // //           ["Min. Price", minPrices, minPrice, setMinPrice],
// // // // // // //           ["Max. Price", maxPrices, maxPrice, setMaxPrice]
// // // // // // //         ].map(([label, options, value, setter]: any) => (
// // // // // // //           <select
// // // // // // //             key={label}
// // // // // // //             value={value}
// // // // // // //             onChange={(e) => setter(e.target.value)}
// // // // // // //             className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-red-400 focus:border-red-400"
// // // // // // //           >
// // // // // // //             <option value="">{label}</option>
// // // // // // //             {options.map((opt: string) => (
// // // // // // //               <option key={opt} value={opt.toLowerCase()}>{opt}</option>
// // // // // // //             ))}
// // // // // // //           </select>
// // // // // // //         ))}
// // // // // // //       </div>

// // // // // // //       {/* Show All Button */}
// // // // // // //       <div className="mb-4">
// // // // // // //         <button
// // // // // // //           // className="bg-red-500 dark:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 dark:hover:bg-red-500 transition"
// // // // // // //         className="bg-blue-500 dark:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 dark:hover:bg-blue-500 transition"

// // // // // // //           onClick={handleShowAll}
// // // // // // //         >
// // // // // // //           Show All Cars
// // // // // // //         </button>
// // // // // // //       </div>

// // // // // // //       {/* AI Search */}
// // // // // // //       <div className="flex flex-col md:flex-row gap-4 items-center">
// // // // // // //         <div className="flex-grow relative">
// // // // // // //           {/* <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xl">🤖</span> */}
// // // // // // //           <input
// // // // // // //             type="text"
// // // // // // //             placeholder="AI I am looking for a..."
// // // // // // //             value={aiSearch}
// // // // // // //             onChange={(e) => setAiSearch(e.target.value)}
// // // // // // //             className="w-full pl-10 p-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
// // // // // // //           />
// // // // // // //         </div>
// // // // // // //         <button
// // // // // // //           className="bg-blue-500 dark:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold relative hover:bg-blue-600 dark:hover:bg-blue-600 transition"
// // // // // // //           onClick={handleSubmit}
// // // // // // //         >
// // // // // // //           Search
// // // // // // //           {/* <span className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 bg-green-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">
// // // // // // //             BETA
// // // // // // //           </span> */}
// // // // // // //         </button>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }


// // // // // // // import { JobFilters } from "@/components/general/JobFilters";
// // // // // // // import JobListings from "@/components/general/JobListings";
// // // // // // // import JobListingsLoading from "@/components/general/JobListingsLoading";
// // // // // // // import { Suspense } from "react";

// // // // // // // type SearchParamsProps = {
// // // // // // //   searchParams: Promise<{
// // // // // // //     page?: string;
// // // // // // //     jobTypes?: string;
// // // // // // //     location?: string;
// // // // // // //     minSalary?: string;
// // // // // // //     maxSalary?: string;
// // // // // // //   }>;
// // // // // // // };

// // // // // // // export default async function Home({ searchParams }: SearchParamsProps) {
// // // // // // //   const params = await searchParams;
// // // // // // //   const pageNum = Number(params.page);
// // // // // // //   const currentPage = isNaN(pageNum) || pageNum < 1 ? 1 : pageNum; // Fallback to page 1 if invalid
// // // // // // //   const jobTypes = params.jobTypes?.split(",").filter(Boolean) || []; // Remove empty strings
// // // // // // //   const location = params.location || "";
// // // // // // //   const minSalary = params.minSalary || "";
// // // // // // //   const maxSalary = params.maxSalary || "";

// // // // // // //   // Create a composite key from all filter parameters
// // // // // // //   const filterKey = `page=${currentPage};types=${jobTypes.join(
// // // // // // //     ","
// // // // // // //   )};location=${location};minSalary=${minSalary};maxSalary=${maxSalary}`;

// // // // // // //   return (
// // // // // // //     <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
// // // // // // //       <JobFilters />
// // // // // // //       <div className="col-span-1 md:col-span-2 flex flex-col gap-5">
// // // // // // //         <Suspense key={filterKey} fallback={<JobListingsLoading />}>
// // // // // // //           <JobListings
// // // // // // //             currentPage={currentPage}
// // // // // // //             jobTypes={jobTypes}
// // // // // // //             location={location}
// // // // // // //             minSalary={minSalary}
// // // // // // //             maxSalary={maxSalary}
// // // // // // //           />
// // // // // // //         </Suspense>
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }


// // // // // // // import { prisma } from "../utils/db"; // <- import Prisma client

// // // // // // // // Ensure fresh data on each request
// // // // // // // export const dynamic = "force-dynamic";

// // // // // // // export default async function Home() {
// // // // // // //   // Fetch all job posts
// // // // // // //   const jobPosts = await prisma.jobPost.findMany({
// // // // // // //     orderBy: {
// // // // // // //       createdAt: "desc",
// // // // // // //     },
// // // // // // //   });

// // // // // // //   return (
// // // // // // //     <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
// // // // // // //       <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Job Posts</h1>

// // // // // // //       {jobPosts.length === 0 ? (
// // // // // // //         <p>No job posts available.</p>
// // // // // // //       ) : (
// // // // // // //         <ul
// // // // // // //           style={{
// // // // // // //             listStyle: "none",
// // // // // // //             padding: 0,
// // // // // // //             display: "grid",
// // // // // // //             gap: "1.5rem",
// // // // // // //           }}
// // // // // // //         >
// // // // // // //           {jobPosts.map((job) => (
// // // // // // //             <li
// // // // // // //               key={job.id}
// // // // // // //               style={{
// // // // // // //                 padding: "1rem",
// // // // // // //                 border: "1px solid #ccc",
// // // // // // //                 borderRadius: "0.5rem",
// // // // // // //                 boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
// // // // // // //               }}
// // // // // // //             >
// // // // // // //               <h2 style={{ fontSize: "1.25rem", fontWeight: "bold" }}>
// // // // // // //                 {job.jobTitle}
// // // // // // //               </h2>
// // // // // // //               <p>
// // // // // // //                 <strong>Location:</strong> {job.location}
// // // // // // //               </p>
// // // // // // //               <p>
// // // // // // //                 <strong>Salary:</strong> ${job.salaryFrom} - ${job.salaryTo}
// // // // // // //               </p>
// // // // // // //               <p>
// // // // // // //                 <strong>Employment Type:</strong> {job.employmentType}
// // // // // // //               </p>
// // // // // // //               <p>
// // // // // // //                 <strong>Benefits:</strong> {job.benefits.join(", ")}
// // // // // // //               </p>
// // // // // // //               <p style={{ marginTop: "0.5rem" }}>{job.jobDescription}</p>
// // // // // // //               <p style={{ fontSize: "0.85rem", color: "#555" }}>
// // // // // // //                 Posted on:{" "}
// // // // // // //                 {new Date(job.createdAt).toLocaleDateString("en-US", {
// // // // // // //                   year: "numeric",
// // // // // // //                   month: "long",
// // // // // // //                   day: "numeric",
// // // // // // //                 })}
// // // // // // //               </p>
// // // // // // //             </li>
// // // // // // //           ))}
// // // // // // //         </ul>
// // // // // // //       )}
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }
// // // // // // // "use client";
// // // // // // // import { useState, useEffect } from "react";
// // // // // // // import CarFilters from "@/components/general/CarFilters";

// // // // // // // export default function HomePage() {
// // // // // // //   const [cars, setCars] = useState<any[]>([]);
// // // // // // //   const [page, setPage] = useState(1);
// // // // // // //   const [totalPages, setTotalPages] = useState(1);
// // // // // // //   const limit = 12; // cars per page
// // // // // // //   const [filters, setFilters] = useState({});

// // // // // // //   const fetchCars = async (filters: any = {}, pageNum: number = 1) => {
// // // // // // //     const query = new URLSearchParams({ ...filters, page: pageNum.toString(), limit: limit.toString() }).toString();
// // // // // // //     const res = await fetch(`/api/cars?${query}`);
// // // // // // //     const data = await res.json();
// // // // // // //     setCars(data.cars);
// // // // // // //     setTotalPages(Math.ceil(data.total / limit));
// // // // // // //     setPage(data.page);
// // // // // // //   };

// // // // // // //   useEffect(() => {
// // // // // // //     fetchCars(filters, page);
// // // // // // //   }, [filters, page]);

// // // // // // //   const handleFilter = (newFilters: any) => {
// // // // // // //     setFilters(newFilters);
// // // // // // //     setPage(1); // reset page when filters change
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div className="p-8 font-sans bg-gray-50 dark:bg-gray-900 min-h-screen">
// // // // // // //       <h1 className="text-4xl font-bold mb-6 text-blue-700 dark:text-blue-400 text-center">
// // // // // // //         Car Listings
// // // // // // //       </h1>

// // // // // // //       <CarFilters onFilter={handleFilter} />

// // // // // // //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
// // // // // // //         {cars.length === 0 && (
// // // // // // //           <p className="text-gray-700 dark:text-gray-300 text-center col-span-full">
// // // // // // //             No cars found.
// // // // // // //           </p>
// // // // // // //         )}

// // // // // // //         {cars.map((car) => (
// // // // // // //           <div
// // // // // // //             key={car.id}
// // // // // // //             className="bg-white dark:bg-gray-800 border border-blue-100 dark:border-blue-700 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition p-6 flex flex-col justify-between"
// // // // // // //           >
// // // // // // //             <div>
// // // // // // //               <h2 className="text-2xl font-bold mb-2 text-blue-800 dark:text-blue-300">
// // // // // // //                 {car.title}
// // // // // // //               </h2>
// // // // // // //               <p className="text-gray-700 dark:text-gray-300 mb-1">
// // // // // // //                 {car.year} {car.make} {car.model}
// // // // // // //               </p>
// // // // // // //               <p className="text-gray-700 dark:text-gray-300 mb-1">
// // // // // // //                 Price: <span className="text-blue-600 dark:text-blue-400">${car.price}</span>
// // // // // // //               </p>
// // // // // // //               <p className="text-gray-700 dark:text-gray-300 mb-1">
// // // // // // //                 Location: {car.city}, {car.state} | Odometer: {car.odometer} km
// // // // // // //               </p>
// // // // // // //               <div className="flex flex-wrap gap-2 mt-2">
// // // // // // //                 <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 rounded-full text-sm">
// // // // // // //                   {car.transmission}
// // // // // // //                 </span>
// // // // // // //                 <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 rounded-full text-sm">
// // // // // // //                   {car.fuel_type}
// // // // // // //                 </span>
// // // // // // //                 <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 rounded-full text-sm">
// // // // // // //                   {car.condition}
// // // // // // //                 </span>
// // // // // // //               </div>
// // // // // // //             </div>

// // // // // // //             <a
// // // // // // //               href={car.full_path}
// // // // // // //               target="_blank"
// // // // // // //               rel="noopener noreferrer"
// // // // // // //               className="mt-4 w-full text-center px-4 py-2 bg-blue-600 dark:bg-black text-white font-semibold rounded-lg hover:bg-blue-700 dark:hover:bg-gray-700 transition"
// // // // // // //             >
// // // // // // //               See Details
// // // // // // //             </a>
// // // // // // //           </div>
// // // // // // //         ))}
// // // // // // //       </div>

// // // // // // //       {/* Pagination */}
// // // // // // //       {totalPages > 1 && (
// // // // // // //         <div className="flex justify-center mt-8 gap-2">
// // // // // // //           <button
// // // // // // //             disabled={page === 1}
// // // // // // //             onClick={() => setPage(page - 1)}
// // // // // // //             className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50"
// // // // // // //           >
// // // // // // //             Prev
// // // // // // //           </button>
// // // // // // //           {Array.from({ length: totalPages }, (_, i) => (
// // // // // // //             <button
// // // // // // //               key={i + 1}
// // // // // // //               onClick={() => setPage(i + 1)}
// // // // // // //               className={`px-4 py-2 rounded-lg ${
// // // // // // //                 page === i + 1
// // // // // // //                   ? "bg-blue-600 dark:bg-blue-400 text-white"
// // // // // // //                   : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
// // // // // // //               }`}
// // // // // // //             >
// // // // // // //               {i + 1}
// // // // // // //             </button>
// // // // // // //           ))}
// // // // // // //           <button
// // // // // // //             disabled={page === totalPages}
// // // // // // //             onClick={() => setPage(page + 1)}
// // // // // // //             className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50"
// // // // // // //           >
// // // // // // //             Next
// // // // // // //           </button>
// // // // // // //         </div>
// // // // // // //       )}
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }
// // // // // // // //////////////////////////////////////////////////////
// // // // // // // "use client"; // ← Add this at the very top

// // // // // // // import { useState, useEffect } from "react";
// // // // // // // import CarFilters from "@/components/general/CarFilters";

// // // // // // // export default function HomePage() {
// // // // // // //   const [cars, setCars] = useState<any[]>([]);
// // // // // // //   const [page, setPage] = useState(1);
// // // // // // //   const [totalPages, setTotalPages] = useState(1);
// // // // // // //   const limit = 12;
// // // // // // //   const [filters, setFilters] = useState({});

// // // // // // //   const fetchCars = async (filters: any = {}, pageNum: number = 1) => {
// // // // // // //     const query = new URLSearchParams({ ...filters, page: pageNum.toString(), limit: limit.toString() }).toString();
// // // // // // //     const res = await fetch(`/api/cars?${query}`);
// // // // // // //     const data = await res.json();
// // // // // // //     setCars(data.cars);
// // // // // // //     setTotalPages(Math.ceil(data.total / limit));
// // // // // // //     setPage(data.page);
// // // // // // //   };

// // // // // // //   useEffect(() => {
// // // // // // //     fetchCars(filters, page);
// // // // // // //   }, [filters, page]);

// // // // // // //   const handleFilter = (newFilters: any) => {
// // // // // // //     setFilters(newFilters);
// // // // // // //     setPage(1);
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div className="p-8 font-sans bg-gray-50 dark:bg-gray-900 min-h-screen">
 
// // // // // // //       <CarFilters onFilter={handleFilter} />

// // // // // // //       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
// // // // // // //         {cars.length === 0 && (
// // // // // // //           <p className="text-gray-700 dark:text-gray-300 text-center col-span-full">
// // // // // // //             No cars found.
// // // // // // //           </p>
// // // // // // //         )}

// // // // // // //         {cars.map((car) => (
// // // // // // //           <div
// // // // // // //             key={car.id}
// // // // // // //             className="bg-white dark:bg-gray-800 border border-blue-100 dark:border-blue-700 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition p-6 flex flex-col justify-between"
// // // // // // //           >
// // // // // // //             <div>
// // // // // // //               <h2 className="text-2xl font-bold mb-2 text-blue-800 dark:text-blue-300">
// // // // // // //                 {car.title}
// // // // // // //               </h2>
// // // // // // //               <p className="text-gray-700 dark:text-gray-300 mb-1">
// // // // // // //                 {car.year} {car.make} {car.model}
// // // // // // //               </p>
// // // // // // //               <p className="text-gray-700 dark:text-gray-300 mb-1">
// // // // // // //                 Price: <span className="text-blue-600 dark:text-blue-400">${car.price}</span>
// // // // // // //               </p>
// // // // // // //               <p className="text-gray-700 dark:text-gray-300 mb-1">
// // // // // // //                 Location: {car.city}, {car.state} | Odometer: {car.odometer} km
// // // // // // //               </p>
// // // // // // //               <div className="flex flex-wrap gap-2 mt-2">
// // // // // // //                 <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 rounded-full text-sm">
// // // // // // //                   {car.transmission}
// // // // // // //                 </span>
// // // // // // //                 <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 rounded-full text-sm">
// // // // // // //                   {car.fuel_type}
// // // // // // //                 </span>
// // // // // // //                 <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 rounded-full text-sm">
// // // // // // //                   {car.condition}
// // // // // // //                 </span>
// // // // // // //               </div>
// // // // // // //             </div>

// // // // // // //             <a
// // // // // // //               href={car.full_path}
// // // // // // //               target="_blank"
// // // // // // //               rel="noopener noreferrer"
// // // // // // //               className="mt-4 w-full text-center px-4 py-2 bg-blue-600 dark:bg-black text-white font-semibold rounded-lg hover:bg-blue-700 dark:hover:bg-gray-700 transition"
// // // // // // //             >
// // // // // // //               See Details
// // // // // // //             </a>
// // // // // // //           </div>
// // // // // // //         ))}
// // // // // // //       </div>

// // // // // // //       {/* Pagination */}
// // // // // // //       {totalPages > 1 && (
// // // // // // //         <div className="flex justify-center mt-8 gap-2">
// // // // // // //           <button
// // // // // // //             disabled={page === 1}
// // // // // // //             onClick={() => setPage(page - 1)}
// // // // // // //             className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50"
// // // // // // //           >
// // // // // // //             Prev
// // // // // // //           </button>
// // // // // // //           {Array.from({ length: totalPages }, (_, i) => (
// // // // // // //             <button
// // // // // // //               key={i + 1}
// // // // // // //               onClick={() => setPage(i + 1)}
// // // // // // //               className={`px-4 py-2 rounded-lg ${
// // // // // // //                 page === i + 1
// // // // // // //                   ? "bg-blue-600 dark:bg-blue-400 text-white"
// // // // // // //                   : "bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600"
// // // // // // //               }`}
// // // // // // //             >
// // // // // // //               {i + 1}
// // // // // // //             </button>
// // // // // // //           ))}
// // // // // // //           <button
// // // // // // //             disabled={page === totalPages}
// // // // // // //             onClick={() => setPage(page + 1)}
// // // // // // //             className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 disabled:opacity-50"
// // // // // // //           >
// // // // // // //             Next
// // // // // // //           </button>
// // // // // // //         </div>
// // // // // // //       )}
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }

// // // // // // // "use client";

// // // // // // // import { useState } from "react";
// // // // // // // import { useRouter } from "next/navigation";
// // // // // // // import CarFilters from "@/components/general/CarFilters";

// // // // // // // type Filters = {
// // // // // // //   make?: string;
// // // // // // //   year?: string;
// // // // // // //   minPrice?: string;
// // // // // // //   maxPrice?: string;
// // // // // // //   city?: string;
// // // // // // // };

// // // // // // // export default function SearchPage() {
// // // // // // //   const router = useRouter();
// // // // // // //   const [filters, setFilters] = useState<Filters>({});

// // // // // // //   const handleFilter = (newFilters: Filters) => {
// // // // // // //     setFilters(newFilters);

// // // // // // //     const queryParams = new URLSearchParams();
// // // // // // //     Object.entries(newFilters).forEach(([key, value]) => {
// // // // // // //       if (value) queryParams.append(key, value);
// // // // // // //     });

// // // // // // //     router.push(`/results?${queryParams.toString()}`);
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div className="p-8 font-sans bg-gray-50 dark:bg-gray-900 min-h-screen flex flex-col items-center">
// // // // // // //       <h1 className="text-3xl font-bold text-blue-800 dark:text-blue-300 mb-6">
// // // // // // //         Search for Cars
// // // // // // //       </h1>
// // // // // // //       <div className="w-full max-w-2xl">
// // // // // // //         <CarFilters onFilter={handleFilter} initialFilters={filters} />
// // // // // // //       </div>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }


// // // // // // // "use client";

// // // // // // // import { useState } from "react";
// // // // // // // import { useRouter } from "next/navigation";
// // // // // // // import CarFilters from "@/components/general/CarFilters";

// // // // // // // type Filters = {
// // // // // // //   state?: string;
// // // // // // //   make?: string;
// // // // // // //   model?: string;
// // // // // // //   city?: string;
// // // // // // //   bodyType?: string;
// // // // // // //   minPrice?: string;
// // // // // // //   maxPrice?: string;
// // // // // // //   aiSearch?: string;
// // // // // // // };

// // // // // // // const states = ["All", "ACT", "NSW", "NT", "QLD", "SA", "TAS", "VIC", "WA"];
// // // // // // // const bodyTypes = ["All", "Sedan", "SUV", "Hatchback", "Truck", "Coupe", "Convertible"];

// // // // // // // export default function SearchPage() {
// // // // // // //   const router = useRouter();

// // // // // // //   const [filters, setFilters] = useState<Filters>({
// // // // // // //     state: "All",
// // // // // // //     make: "",
// // // // // // //     model: "",
// // // // // // //     city: "",
// // // // // // //     bodyType: "All",
// // // // // // //     minPrice: "",
// // // // // // //     maxPrice: "",
// // // // // // //     aiSearch: "",
// // // // // // //   });

// // // // // // //   const handleFilterChange = (key: keyof Filters, value: string) => {
// // // // // // //     setFilters((prev) => ({ ...prev, [key]: value }));
// // // // // // //   };

// // // // // // //   const handleSubmit = (e: React.FormEvent) => {
// // // // // // //     e.preventDefault();

// // // // // // //     const queryParams = new URLSearchParams();
// // // // // // //     Object.entries(filters).forEach(([key, value]) => {
// // // // // // //       if (value && value !== "All") queryParams.append(key, value);
// // // // // // //     });

// // // // // // //     router.push(`/results?${queryParams.toString()}`);
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <div className="p-8 font-sans bg-gray-50 dark:bg-gray-900 min-h-screen flex flex-col items-center">
// // // // // // //       <h1 className="text-4xl font-bold text-blue-800 dark:text-blue-300 mb-8 text-center">
// // // // // // //         Car Buying Just Got Smarter
// // // // // // //       </h1>

// // // // // // //       <form onSubmit={handleSubmit} className="w-full max-w-3xl bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md flex flex-col gap-4">
// // // // // // //         {/* State */}
// // // // // // //         <div className="flex flex-col md:flex-row gap-4">
// // // // // // //           <div className="flex-1 flex flex-col">
// // // // // // //             <label className="font-semibold text-gray-700 dark:text-gray-300">State</label>
// // // // // // //             <select
// // // // // // //               value={filters.state}
// // // // // // //               onChange={(e) => handleFilterChange("state", e.target.value)}
// // // // // // //               className="border border-gray-300 dark:border-gray-700 rounded px-3 py-2 dark:bg-gray-900 dark:text-white"
// // // // // // //             >
// // // // // // //               {states.map((state) => (
// // // // // // //                 <option key={state} value={state}>{state}</option>
// // // // // // //               ))}
// // // // // // //             </select>
// // // // // // //           </div>

// // // // // // //           {/* Make */}
// // // // // // //           <div className="flex-1 flex flex-col">
// // // // // // //             <label className="font-semibold text-gray-700 dark:text-gray-300">Make</label>
// // // // // // //             <input
// // // // // // //               type="text"
// // // // // // //               value={filters.make}
// // // // // // //               onChange={(e) => handleFilterChange("make", e.target.value)}
// // // // // // //               placeholder="Toyota, Honda..."
// // // // // // //               className="border border-gray-300 dark:border-gray-700 rounded px-3 py-2 dark:bg-gray-900 dark:text-white"
// // // // // // //             />
// // // // // // //           </div>

// // // // // // //           {/* Model */}
// // // // // // //           <div className="flex-1 flex flex-col">
// // // // // // //             <label className="font-semibold text-gray-700 dark:text-gray-300">Model</label>
// // // // // // //             <input
// // // // // // //               type="text"
// // // // // // //               value={filters.model}
// // // // // // //               onChange={(e) => handleFilterChange("model", e.target.value)}
// // // // // // //               placeholder="Corolla, Civic..."
// // // // // // //               className="border border-gray-300 dark:border-gray-700 rounded px-3 py-2 dark:bg-gray-900 dark:text-white"
// // // // // // //             />
// // // // // // //           </div>
// // // // // // //         </div>

// // // // // // //         {/* City and Body Type */}
// // // // // // //         <div className="flex flex-col md:flex-row gap-4">
// // // // // // //           {/* City */}
// // // // // // //           <div className="flex-1 flex flex-col">
// // // // // // //             <label className="font-semibold text-gray-700 dark:text-gray-300">City</label>
// // // // // // //             <input
// // // // // // //               type="text"
// // // // // // //               value={filters.city}
// // // // // // //               onChange={(e) => handleFilterChange("city", e.target.value)}
// // // // // // //               placeholder="Colombo..."
// // // // // // //               className="border border-gray-300 dark:border-gray-700 rounded px-3 py-2 dark:bg-gray-900 dark:text-white"
// // // // // // //             />
// // // // // // //           </div>

// // // // // // //           {/* Body Type */}
// // // // // // //           <div className="flex-1 flex flex-col">
// // // // // // //             <label className="font-semibold text-gray-700 dark:text-gray-300">Body Type</label>
// // // // // // //             <select
// // // // // // //               value={filters.bodyType}
// // // // // // //               onChange={(e) => handleFilterChange("bodyType", e.target.value)}
// // // // // // //               className="border border-gray-300 dark:border-gray-700 rounded px-3 py-2 dark:bg-gray-900 dark:text-white"
// // // // // // //             >
// // // // // // //               {bodyTypes.map((type) => (
// // // // // // //                 <option key={type} value={type}>{type}</option>
// // // // // // //               ))}
// // // // // // //             </select>
// // // // // // //           </div>
// // // // // // //         </div>

// // // // // // //         {/* Min and Max Price */}
// // // // // // //         <div className="flex flex-col md:flex-row gap-4">
// // // // // // //           <div className="flex-1 flex flex-col">
// // // // // // //             <label className="font-semibold text-gray-700 dark:text-gray-300">Min. Price</label>
// // // // // // //             <input
// // // // // // //               type="number"
// // // // // // //               value={filters.minPrice}
// // // // // // //               onChange={(e) => handleFilterChange("minPrice", e.target.value)}
// // // // // // //               placeholder="10000"
// // // // // // //               className="border border-gray-300 dark:border-gray-700 rounded px-3 py-2 dark:bg-gray-900 dark:text-white"
// // // // // // //             />
// // // // // // //           </div>

// // // // // // //           <div className="flex-1 flex flex-col">
// // // // // // //             <label className="font-semibold text-gray-700 dark:text-gray-300">Max. Price</label>
// // // // // // //             <input
// // // // // // //               type="number"
// // // // // // //               value={filters.maxPrice}
// // // // // // //               onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
// // // // // // //               placeholder="50000"
// // // // // // //               className="border border-gray-300 dark:border-gray-700 rounded px-3 py-2 dark:bg-gray-900 dark:text-white"
// // // // // // //             />
// // // // // // //           </div>
// // // // // // //         </div>

// // // // // // //         {/* AI Search */}
// // // // // // //         <div className="flex flex-col">
// // // // // // //           <label className="font-semibold text-gray-700 dark:text-gray-300">AI</label>
// // // // // // //           <input
// // // // // // //             type="text"
// // // // // // //             value={filters.aiSearch}
// // // // // // //             onChange={(e) => handleFilterChange("aiSearch", e.target.value)}
// // // // // // //             placeholder="I am looking for a..."
// // // // // // //             className="border border-gray-300 dark:border-gray-700 rounded px-3 py-2 dark:bg-gray-900 dark:text-white"
// // // // // // //           />
// // // // // // //         </div>

// // // // // // //         {/* Submit */}
// // // // // // //         <button
// // // // // // //           type="submit"
// // // // // // //           className="w-full py-3 mt-2 bg-blue-600 dark:bg-black text-white font-semibold rounded-lg hover:bg-blue-700 dark:hover:bg-gray-700 transition"
// // // // // // //         >
// // // // // // //           Search
// // // // // // //         </button>

// // // // // // //         <button
// // // // // // //           type="button"
// // // // // // //           onClick={() => router.push("/results")}
// // // // // // //           className="w-full py-3 mt-2 bg-gray-200 dark:bg-gray-700 text-black dark:text-white font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
// // // // // // //         >
// // // // // // //           Show All Cars
// // // // // // //         </button>
// // // // // // //       </form>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }

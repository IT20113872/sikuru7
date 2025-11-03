import { prisma } from "@/app/utils/db";
import { requireUser } from "@/app/utils/requireUser";
import { CreateMatrimonyForm } from "@/components/forms/CreateMatrimonyForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { redirect } from "next/navigation";

async function getUser(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { name: true, email: true },
  });

  if (!user) redirect("/");

  return user;
}

export default async function PostAdsPage() {
  const session = await requireUser();
  const user = await getUser(session.id);

  const guidelines = [
    {
      en: "🔒 Anonymous Posting: Your phone number and email will not be publicly displayed. Your name and other details will appear on your profile. Interested users can contact you via Sikuruhathe.lk. All inquiries are reviewed for authenticity by our team. After review, we forward genuine messages to your registered email using your reference number.",
      si: "🔒 නිර්නාමික පළකිරීම්: ඔබගේ දුරකථන අංකය සහ ඊමේල් ලිපිනය ප්‍රසිද්ධියේ නොපෙන්වයි. ඔබගේ නම සහ අනෙකුත් විස්තර පෙන්වනු ඇත. උනන්දුවක් දක්වන පරිශීලකයින්ට Sikuruhathe.lk හරහා ඔබව සම්බන්ධ කර ගත හැකිය. සියලු විමසීම් පළමුව අපගේ කණ්ඩායම විසින් සත්‍යතාවය සඳහා සමාලෝචනය කරනු ලැබේ. සමාලෝචනයෙන් පසු, අපි ඔබේ යොමු අංකය භාවිතා කරමින් අව්‍යාජ පණිවිඩ ඔබගේ ලියාපදිංචි කළ ඊමේල් ලිපිනයට යොමු කරන්නෙමු.",
    },
    {
      en: "📞 Normal Posting: Your phone number and email will be visible to everyone. Interested users can contact you directly without our mediation.",
      si: "📞 සාමාන්‍ය පළකිරීම්: ඔබගේ දුරකථන අංකය සහ ඊමේල් ලිපිනය සියලු දෙනාටම දර්ශනය වනු ඇත. උනන්දුවක් දක්වන පරිශීලකයින්ට අපගේ මැදිහත්වීමකින් තොරව ඔබව සෘජුවම සම්බන්ධ කර ගත හැකිය.",
    },
    {
      en: "Every ad remains active for 2 weeks from the date of posting.",
      si: "සෑම දැන්වීමක්ම පළ කළ දින සිට සති 2 ක් සඳහා සක්‍රියව පවතිනු ඇත.",
    },
    // {
    //   en: "Posting Fee: The fee for posting an ad is LKR 500 per ad.",
    //   si: "දැන්වීමක් පළ කිරීමේ ගාස්තුව එක් දැන්වීමක් සඳහා රුපියල් 500 කි.",
    // },
    {
      en: "If you face any issues while posting your ad, our 24/7 support team is ready to assist. Call or message us, and we’ll guide you step-by-step. Contact number: 075 255 2054.",
      si: "ඔබේ දැන්වීම පළ කිරීමේදී යම් අපහසුතාවයකට මුහුණ දෙන්නේ නම්, අපගේ 24/7 සහාය කණ්ඩායම ඔබට සහාය වීමට සූදානම්ය. අපට ඇමතුමක් ලබා දෙන්න හෝ පණිවිඩයක් යවන්න, එවිට අපි ඔබට පියවරෙන් පියවර මඟ පෙන්වන්නෙමු. සම්බන්ධ කර ගත හැකි අංකය: 075 255 2054.",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Welcome to SikuruHathe.lk!
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Create your matrimony ad with ease
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section */}
        <section className="lg:col-span-2">
          <Card className="p-6 dark:bg-gray-900 dark:border-gray-700 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                Create Your Matrimony Ad
              </CardTitle>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Please read the guidelines before posting your ad.
              </p>
            </CardHeader>
            <CardContent>
              <CreateMatrimonyForm
                userName={user.name || ""}
                userEmail={user.email || ""}
              />
            </CardContent>
          </Card>
        </section>

        {/* Guidelines Section */}
        <aside className="lg:sticky lg:top-8">
          <Card className="p-6 dark:bg-gray-900 dark:border-gray-700 shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                Guidelines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {guidelines.map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 border rounded-lg bg-gray-50 hover:bg-gray-100 
                             dark:bg-gray-800 dark:hover:bg-gray-700 
                             dark:border-gray-600 transition-all duration-200"
                >
                  <p className="font-semibold text-sm text-gray-900 dark:text-gray-100 mb-1">
                    {item.en}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {item.si}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}

// import { prisma } from "@/app/utils/db";
// import { requireUser } from "@/app/utils/requireUser";
// import { CreateMatrimonyForm } from "@/components/forms/CreateMatrimonyForm";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { redirect } from "next/navigation";

// async function getUser(userId: string) {
//   const user = await prisma.user.findUnique({
//     where: { id: userId },
//     select: { name: true, email: true },
//   });

//   if (!user) redirect("/");

//   return user;
// }

// export default async function PostAdsPage() {
//   const session = await requireUser();
//   const user = await getUser(session.id);

//   const guidelines = [
//     {
//       en: "Fill in your details accurately.",
//       si: "ඔබගේ තොරතුරු නිවැරදිව පුරවන්න.",
//     },
//     {
//       en: "Your ad will be reviewed before it goes live.",
//       si: "ඔබගේ දැන්වීම පළවීමට පෙර සමාලෝචනය කරනු ඇත.",
//     },
//     {
//       en: "Provide a sincere description about yourself.",
//       si: "ඔබ ගැන සත්ය විස්තර සපයන්න.",
//     },
//     { en: "Minimum age is 18 years.", si: "අවම වයස අවුරුදු 18 විය යුතුය." },
//     {
//       en: "Descriptions should be at least 20 characters long.",
//       si: "විස්තරය අවම වශයෙන් අක්ෂර 20කින් සමන්විත විය යුතුය.",
//     },
//   ];

//   return (
//     <div className="container mx-auto px-4 py-6">
//       <h1 className="text-2xl font-bold mb-6">
//         SikuruHathe.lk වෙත සාදරයෙන් පිළිගනිමු! 
//       </h1>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Form Section */}
//         <Card className="lg:col-span-2 p-4 dark:bg-gray-900 dark:border-gray-700">
//           <CardHeader>
//             <CardTitle className="text-xl mb-2 dark:text-gray-100">
//               කරුණාකර ඔබේ දැන්වීම පළ කිරීමට පෙර උපදෙස්‌ කියවන්න.
//             </CardTitle>
//           </CardHeader>
//           <CardContent>
//             <CreateMatrimonyForm
//               userName={user.name || ""}
//               userEmail={user.email || ""}
//             />
//           </CardContent>
//         </Card>

//         {/* Guidelines / Sidebar */}
//         <div className="col-span-1">
//           <Card className="lg:sticky lg:top-6 p-4 space-y-4 dark:bg-gray-900 dark:border-gray-700">
//             <CardHeader>
//               <CardTitle className="text-xl mb-2 dark:text-gray-100">
//                 Guidelines
//               </CardTitle>
//             </CardHeader>
//             <CardContent className="space-y-4">
//               {guidelines.map((item, idx) => (
//                 <div
//                   key={idx}
//                   className="p-3 border rounded-lg bg-gray-50 hover:bg-gray-100 
//                              dark:bg-gray-800 dark:hover:bg-gray-700 
//                              dark:border-gray-600 transition"
//                 >
//                   <p className="font-bold text-sm mb-1 text-gray-900 dark:text-gray-100">
//                     {item.en}
//                   </p>
//                   <p className="font-bold text-sm text-gray-600 dark:text-gray-400">
//                     {item.si}
//                   </p>
//                 </div>
//               ))}
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     </div>
//   );
// }


// // import { prisma } from "@/app/utils/db";
// // import { requireUser } from "@/app/utils/requireUser";
// // import { CreateMatrimonyForm } from "@/components/forms/CreateMatrimonyForm";
// // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // import { redirect } from "next/navigation";

// // async function getUser(userId: string) {
// //   const user = await prisma.user.findUnique({
// //     where: { id: userId },
// //     select: { name: true, email: true },
// //   });

// //   if (!user) redirect("/");

// //   return user;
// // }

// // export default async function PostAdsPage() {
// //   const session = await requireUser();
// //   const user = await getUser(session.id);

// //   const guidelines = [
// //     {
// //       en: "Fill in your details accurately.",
// //       si: "ඔබගේ තොරතුරු නිවැරදිව පුරවන්න.",
// //     },
// //     {
// //       en: "Your ad will be reviewed before it goes live.",
// //       si: "ඔබගේ දැන්වීම පළවීමට පෙර සමාලෝචනය කරනු ඇත.",
// //     },
// //     {
// //       en: "Provide a sincere description about yourself.",
// //       si: "ඔබ ගැන සත්ය විස්තර සපයන්න.",
// //     },
// //     { en: "Minimum age is 18 years.", si: "අවම වයස අවුරුදු 18 විය යුතුය." },
// //     {
// //       en: "Descriptions should be at least 20 characters long.",
// //       si: "විස්තරය අවම වශයෙන් අක්ෂර 20කින් සමන්විත විය යුතුය.",
// //     },
// //   ];

// //   return (
// //     <div className="container mx-auto px-4 py-6">
// //       <h1 className="text-2xl font-bold mb-6">
// //         ඔබගේ මංගල දැන්වීම පළ කරන්න
// //       </h1>

// //       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
// //         {/* Form Section */}
// //         <Card className="lg:col-span-2 p-4">
// //           <CardHeader>
// //             <CardTitle className="text-xl mb-2">
// //               පහත විස්තර නිවැරදිව ලබා දෙන්න
// //             </CardTitle>
// //           </CardHeader>
// //           <CardContent>
// //             <CreateMatrimonyForm
// //               userName={user.name || ""}
// //               userEmail={user.email || ""}
// //             />
// //           </CardContent>
// //         </Card>

// //         {/* Guidelines / Sidebar */}
// //         <div className="col-span-1">
// //           <Card className="lg:sticky lg:top-6 p-4 space-y-4">
// //             <CardHeader>
// //               <CardTitle className="text-xl mb-2">Guidelines</CardTitle>
// //             </CardHeader>
// //             <CardContent className="space-y-4">
// //               {guidelines.map((item, idx) => (
// //                 <div
// //                   key={idx}
// //                   className="p-3 border rounded-lg bg-gray-50 hover:bg-gray-100 transition"
// //                 >
// //                   <p className="font-bold text-sm mb-1">{item.en}</p>
// //                   <p className="font-bold text-sm text-gray-600">{item.si}</p>
// //                 </div>
// //               ))}
// //             </CardContent>
// //           </Card>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }



// // // // import { prisma } from "@/app/utils/db";
// // // // import { requireUser } from "@/app/utils/requireUser";
// // // // import { CreateMatrimonyForm } from "@/components/forms/CreateMatrimonyForm";
// // // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // // import { redirect } from "next/navigation";

// // // // async function getUser(userId: string) {
// // // //   const data = await prisma.user.findUnique({
// // // //     where: { id: userId },
// // // //     select: { name: true, email: true },
// // // //   });

// // // //   if (!data) return redirect("/");

// // // //   return data;
// // // // }

// // // // export default async function PostAdsPage() {
// // // //   const session = await requireUser();
// // // //   const user = await getUser(session.id);

// // // //   return (
// // // //     <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-5">
// // // //       <Card className="grid grid-cols-1 lg:col-span-2">
// // // //         <CreateMatrimonyForm
// // // //           userName={user.name || ""}
// // // //           userEmail={user.email || ""}
// // // //         />
// // // //       </Card>
// // // //       <div className="col-span-1">
// // // //         <Card className="lg:sticky lg:top-4">
// // // //           <CardHeader>
// // // //             <CardTitle className="text-xl">Matrimony Ads Guidelines</CardTitle>
// // // //           </CardHeader>
// // // //           <CardContent>
// // // //             <p className="text-sm text-muted-foreground">
// // // //               Fill in your details accurately. Your ad will be reviewed before
// // // //               it goes live. Make sure to provide a sincere description about
// // // //               yourself.
// // // //             </p>
// // // //           </CardContent>
// // // //         </Card>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }


// // // import { prisma } from "@/app/utils/db";
// // // import { requireUser } from "@/app/utils/requireUser";
// // // import { CreateMatrimonyForm } from "@/components/forms/CreateMatrimonyForm";
// // // import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// // // import { redirect } from "next/navigation";

// // // async function getUser(userId: string) {
// // //   const user = await prisma.user.findUnique({
// // //     where: { id: userId },
// // //     select: { name: true, email: true },
// // //   });

// // //   if (!user) return redirect("/");

// // //   return user;
// // // }

// // // export default async function PostAdsPage() {
// // //   const session = await requireUser();
// // //   const user = await getUser(session.id);

// // //   return (
// // //     <div className="container mx-auto px-4 py-6">
// // //       <h1 className="text-2xl font-bold mb-6">ඔබගේ මංගල දැන්වීම පළ කරන්න</h1>
// // //       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
// // //         {/* Form Section */}
// // //         <Card className="lg:col-span-2 p-4">
// // //           <CardHeader>
// // //             <CardTitle className="text-xl mb-2">පහත විස්තර නිවැරදිව ලබා දෙන්න</CardTitle>
// // //           </CardHeader>
// // //           <CardContent>
// // //             <CreateMatrimonyForm
// // //               userName={user.name || ""}
// // //               userEmail={user.email || ""}
// // //             />
// // //           </CardContent>
// // //         </Card>

// // //         {/* Guidelines / Sidebar */}
// // //         <div className="col-span-1">
// // //           <Card className="lg:sticky lg:top-6 p-4">
// // //             <CardHeader>
// // //               <CardTitle className="text-xl">Guidelines</CardTitle>
// // //             </CardHeader>
// // //             <CardContent>
// // //               <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
// // //                 <li>Fill in your details accurately.</li>
// // //                 <li>Your ad will be reviewed before it goes live.</li>
// // //                 <li>Provide a sincere description about yourself.</li>
// // //                 <li>Minimum age is 18 years.</li>
// // //                 <li>Descriptions should be at least 20 characters long.</li>
// // //               </ul>
// // //             </CardContent>
// // //             <hr></hr>
// // //             <CardContent>
// // //   <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
// // //     <li>ඔබගේ තොරතුරු නිවැරදිව පුරවන්න.</li>
// // //     <li>ඔබගේ දැන්වීම පළවීමට පෙර සමාලෝචනය කරනු ඇත.</li>
// // //     <li>ඔබ ගැන සත්ය විස්තර සපයන්න.</li>
// // //     <li>අවම වයස අවුරුදු 18 විය යුතුය.</li>
// // //     <li>විස්තරය අවම වශයෙන් අක්ෂර 20කින් සමන්විත විය යුතුය.</li>
// // //   </ul>
// // // </CardContent>
// // //           </Card>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// import { Navbar } from "@/components/general/Navbar";
// import { ReactNode } from "react";

// export default function MainLayout({ children } : {children: ReactNode}) {
//     return (
//             <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
//             <Navbar />
//             {children}
//         </div>
        
//     );
// }

import { Navbar } from "@/components/general/Navbar";
import { ReactNode } from "react";
import { SessionProvider } from "next-auth/react";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <Navbar />
        {children}
      </div>
    </SessionProvider>
  );
}

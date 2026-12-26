"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
// import Footer from "./Footer";
// import Header from "./Header";

export default function PublicLayout({ children }: any) {
  const client = new QueryClient();
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

//   const scrollDirection = useScrollDirection();

  return (
    <QueryClientProvider client={client}>
      {/* <AuthUserProvider> */}
        {pathname === "/signin" || pathname === "/signup" ? (
          <div className="t-bg-[#F9F9F9] t-min-h-screen">{children}</div>
        ) : (
          <main className="t-relative">
            <div
             
              style={{ zIndex: "4" }}
            >
              {/* <Header /> */}
            </div>
           <div className="">{children}</div>
            {/* <Footer /> */}
          </main>
        )}
      {/* </AuthUserProvider> */}
    </QueryClientProvider>
  );
}

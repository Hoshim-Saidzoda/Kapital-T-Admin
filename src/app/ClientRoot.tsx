"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Providers } from "./providers";
import Header from "@/components/Sidebar"; 
import { useAppSelector } from "@/lib/hooks";

// Создаем внутренний компонент для доступа к Redux
function AuthWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { token } = useAppSelector((state) => state.auth);
  const [isReady, setIsReady] = useState(false);

  const isLoginPage = pathname === "/login";

  useEffect(() => {
     if (!token && !isLoginPage) {
      router.replace("/login");
    } 
     else if (token && isLoginPage) {
      router.replace("/news");
    } else {
      setIsReady(true);
    }
  }, [token, isLoginPage, router]);

   if (!isReady && !isLoginPage) {
    return <div className="min-h-screen bg-white" />;
  }

  return (
    <div className=" ">
      {!isLoginPage && <Header />}
      <div className="flex-1 bg-[#F9FAFB]">
        {children}
      </div>
    </div>
  );
}

export default function ClientRoot({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <AuthWrapper>{children}</AuthWrapper>
    </Providers>
  );
}
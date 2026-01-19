"use client";

import { useAppSelector } from "@/lib/hooks";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { token } = useAppSelector((state) => state.auth);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
     if (!token && pathname !== "/login") {
      router.replace("/login");
    }
    
     if (token && pathname === "/login") {
      router.replace("/news");
    }
  }, [token, pathname, router]);

   if (!token && pathname !== "/login") {
    return <div className="h-screen w-screen bg-white" />; 
  }

  return <>{children}</>;
}
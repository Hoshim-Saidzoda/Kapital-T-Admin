"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Providers } from "./providers";
import Header from "@/components/Sidebar"; 

export default function ClientRoot({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLoginPage = pathname == "/login";

  return (
    <Providers>
      <div className="min-h-screen flex flex-col ">
        {!isLoginPage && <Header />}
        
        <div className="flex-1">
          {children}
        </div>
      </div>
    </Providers>
  );
}
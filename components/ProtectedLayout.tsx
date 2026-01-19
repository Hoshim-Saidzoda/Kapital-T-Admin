"use client";

import React from "react";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return <div className="p-55">{children}</div>;
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { logout } from "@/features/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";  
import { 
  DirectboxNotif, 
  Briefcase, 
  NoteText, 
  LogoutCurve, 
  ProfileCircle, 
  Login,
  Logout,
  UserSquare
} from "iconsax-react";
import Image from "next/image";
import logo from "@/public/logo.png";
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();

   const user = useAppSelector((state) => state.auth.user);

  const handleLogout = () => {
    setIsMenuOpen(false);  
    dispatch(logout());
    router.push("/login");
  };

  return (
    <header className="flex items-center ml-30 max-w-7xl justify-between px-10 py-3 bg-white border-b border-[#F2F4F7] sticky top-0 z-50">
      {/* Логотип */}
      <div className="flex items-center gap-10">
        <div className="flex gap-2 items-center">

                <Image src={logo} alt="Логотип" width={40} height={40} />

      <span className="text-[20px] font-black uppercase tracking-tighter text-[#101828]">КАПИТАЛ-Т</span>
        </div>

      <nav className="flex items-center gap-10">
        <Link href="/news" className={`flex items-center gap-2 font-bold transition-all ${pathname.startsWith("/news") ? "text-[#FFBB00]" : "text-[#101828]"}`}>
          <DirectboxNotif size="22" color="#FFBB00" variant={pathname.startsWith("/news") ? "Bold" : "Linear"} /> Новости
        </Link>
        <Link href="/vacancy" className={`flex items-center gap-2 font-bold transition-all ${pathname.startsWith("/vacancy") ? "text-[#FFBB00]" : "text-[#101828]"}`}>
          <Briefcase size="22" color="#FFBB00" variant={pathname.startsWith("/vacancy") ? "Bold" : "Linear"} /> Вакансии
        </Link>
        <Link href="/applications" className={`flex items-center gap-2 font-bold transition-all ${pathname.startsWith("/applications") ? "text-[#FFBB00]" : "text-[#101828]"}`}>
          <NoteText size="22" color="#FFBB00" variant={pathname.startsWith("/applications") ? "Bold" : "Linear"} /> Заявки
        </Link>
      </nav>

      </div>
       <div className="relative">
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)} 
          className="focus:outline-none hover:opacity-80 transition-opacity"
        >
          <ProfileCircle size="42" color="#111827" variant="Bold" />
        </button>
         {isMenuOpen && (
          <div className="absolute right-0 mt-2 w-64 bg-white rounded-[24px] shadow-2xl border border-[#F2F4F7] p-4 z-50 animate-in fade-in zoom-in duration-200">
             <div className="flex items-center gap-3 p-2 mb-4">
                  <UserSquare size="38" color="#9CA3AF" type="linear" />             
              <div className="overflow-hidden">
                <p className="font-bold text-[#101828] truncate">
                  {user?.fullName || "Admin"}
                </p>
                <p className="text-sm text-[#6B7280] truncate">
                  {user?.phone || "006444919"}
                </p>
              </div>
            </div>

             <button 
  onClick={handleLogout}
  className="w-full flex items-center gap-3 p-3 text-[#F04438] font-bold border-t border-[#F2F4F7] hover:bg-red-50 transition-all rounded-b-xl group"
>
  <div className="bg-[#F04438] p-1.5 rounded-lg text-white group-hover:scale-110 transition-transform flex items-center justify-center">
     <Logout size="20" color="#FFFFFF" variant="Linear" /> 
  </div>
  Выход
</button>
          </div>
        )}
      </div>
    </header>
  );
}
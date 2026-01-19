"use client";

import { useState, useMemo } from "react";
import { useGetPartnerAppsQuery, useGetVacancyAppsQuery } from "@/features/applications/applications.Api";
import { ArrowLeft2, ArrowRight2, ImportCurve } from "iconsax-react";

export default function ApplicationsPage() {
  const [activeTab, setActiveTab] = useState<"partner" | "vacancy">("partner");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

   const { data: partnerApps = [] } = useGetPartnerAppsQuery();
  const { data: vacancyApps = [] } = useGetVacancyAppsQuery();

   const currentData = useMemo(() => {
    return activeTab === "partner" ? partnerApps : vacancyApps;
  }, [activeTab, partnerApps, vacancyApps]);

   const totalPages = Math.ceil(currentData.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = currentData.slice(indexOfFirstItem, indexOfLastItem);

   const handleTabChange = (tab: "partner" | "vacancy") => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  return (
    <main className="max-w-7xl m-auto bg-white min-h-screen p-10">
       <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-[36px] font-bold text-[#101828]">Заявки</h1>
          <div className="w-26 h-1 bg-[#FFBB00] mt-1 rounded-full"></div>
        </div>

        <div className="bg-[#F2F4F7] p-1 rounded-2xl flex">
          <button
            onClick={() => handleTabChange("partner")}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab == "partner" ? "bg-white text-[#101828] shadow-sm" : "text-[#667085]"
            }`}
          >
            На партнёрство
          </button>
          <button
            onClick={() => handleTabChange("vacancy")}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab == "vacancy" ? "bg-white text-[#101828] shadow-sm" : "text-[#667085]"
            }`}
          >
            На вакансии
          </button>
        </div>
      </div>

       <div className="bg-white rounded-4xl border border-[#F2F4F7] overflow-hidden shadow-sm">
        <table className="w-full text-left  border-collapse">
          <thead className=" shadow-sm rounded-4xl">
            <tr className="">
              <th className="px-8 py-5 text-[#6B7280] font-medium text-[12px] uppercase">ФИО</th>
              <th className="px-8 py-5 text-[#6B7280] font-medium text-[12px] uppercase">Телефон</th>
              <th className="px-8 py-5 text-[#6B7280] font-medium text-[12px] uppercase">Email</th>
              
               {activeTab === "partner" && (
                <th className="px-8 py-5 text-[#6B7280] font-medium text-[12px] uppercase">Компания</th>
              )}
              
              <th className="px-8 py-5 text-[#6B7280] font-medium text-[12px] uppercase">Дата</th>
              <th className="px-8 py-5 text-[#6B7280] font-medium text-[12px] uppercase text-center">
                {activeTab === "partner" ? "Предложение" : "Резюме (CV)"}
              </th>
            </tr>
          </thead>
          <tbody   className="  divide-y  divide-[#F2F4F7]  ">
            {currentItems.map((item: any, index: number)  => (
              <tr key={`${item.id}-${index}`} className="   hover:bg-[#FFFBEB] transition-colors">
                <td className="px-8 py-5 font-bold text-[#101828]">{item.fullName}</td>
                <td className="px-8 py-5 font-bold text-[#101828]">{item.phone}</td>
                <td className="px-8 py-5 font-bold text-[#101828]">{item.email}</td>

                {activeTab === "partner" && (
                  <td className="px-8 py-5 font-bold text-[#101828]">{item.companyName}</td>
                )}

                <td className="px-8 py-5 font-bold text-[#101828]">{item.date}</td>
               <td className="px-8 py-5 text-center">
   <a 
    href={item.proposalUrl} 
    download 
    className="text-[#FFBB00] hover:scale-110 transition-transform inline-block cursor-pointer"
    title="Скачать документ"
  >
    <ImportCurve size="24" color="#FFBB00" variant="Bold" />
  </a>
</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

       <div className="flex justify-end items-end gap-3 mt-10">
        <button 
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-[#FFBB00] bg-white disabled:opacity-30"
        >
          <ArrowLeft2 color="#FFBB00" size="18" />
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`w-10 h-10 rounded-full font-bold text-sm transition-all ${
              page === currentPage 
                ? "bg-[#FFBB00] text-white shadow-lg" 
                : "bg-white text-[#98A2B3] border border-[#D1D5DB]"
            }`}
          >
            {page}
          </button>
        ))}

        <button 
          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages || totalPages === 0}
          className="w-10 h-10 flex items-center justify-center rounded-full border border-[#FFBB00] bg-white disabled:opacity-30"
        >
          <ArrowRight2 color="#FFBB00" size="18" />
        </button>
      </div>
    </main>
  );
}
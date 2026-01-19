"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft2, ArrowRight2, Add, Location, Trash, Edit, Eye, EyeSlash } from "iconsax-react";
import { useState, useMemo } from "react";
import { useGetVacanciesQuery, useDeleteVacancyMutation, useUpdateVacancyMutation } from "@/features/vacancy/vacancyApi";

export default function VacanciesPage() {
  const router = useRouter();

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const { data, isLoading } = useGetVacanciesQuery(undefined); 
  const [deleteVacancy] = useDeleteVacancyMutation();
  const [updateVacancy] = useUpdateVacancyMutation();

   const allVacancies = data?.data || [];
  const totalPages = Math.ceil(allVacancies.length / itemsPerPage);
  
  const currentItems = useMemo(() => {
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    return allVacancies.slice(indexOfFirstItem, indexOfLastItem);
  }, [allVacancies, currentPage]);

  if (isLoading) return <div className="p-10 text-center font-bold">Загрузка...</div>;

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "Показать" ? "Скрыть" : "Показать";
    try {
      await updateVacancy({ id, status: newStatus }).unwrap();
    } catch (error) {
      console.error("Ошибка при смене статуса:", error);
    }
  };

  return (
    <main className="p-10 max-w-7xl m-auto bg-white min-h-screen">
       <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-[32px] font-bold text-[#101828]">Вакансии</h1>
          <div className="w-16 h-1 bg-[#FFBB00] mt-1 rounded-full"></div>
        </div>
        <button 
          onClick={() => router.push("/vacancy/add")}
          className="bg-[#FFBB00] text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 hover:bg-[#e6a800] transition-all shadow-lg shadow-orange-100"
        >
          <Add size="20" color="#FFF" /> Добавить
        </button>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentItems.map((item: any) => (
          <div 
            key={item.id} 
            className={`p-8 rounded-[32px] border transition-all flex flex-col h-full ${
              item.status === "Показать" 
                ? "bg-white border-[#F2F4F7] shadow-sm hover:shadow-md" 
                : "bg-[#F9FAFB] border-gray-200 opacity-60 shadow-none" 
            }`}
          >
            <div className="flex justify-between items-center mb-6">
              <span className={`text-[12px] px-4 py-1.5 rounded-full font-semibold transition-colors ${
                item.status === "Показать" ? "bg-[#101828] text-white" : "bg-gray-400 text-white"
              }`}>
                Опыт от {item.experience} года
              </span>
              <div className="flex items-center gap-1.5 text-[#98A2B3] text-[13px]">
                <Location size="16" color="#98A2B3" variant="Bold" />
                {item.location}
              </div>
            </div>

            <h3 className={`text-[22px] font-bold mb-3 leading-tight transition-colors ${
              item.status === "Показать" ? "text-[#101828]" : "text-gray-500"
            }`}>
              {item.title}
            </h3>
            <p className={`text-[14px] leading-relaxed line-relaxed line-clamp-3 mb-8 transition-colors ${
              item.status === "Показать" ? "text-[#667085]" : "text-gray-400"
            }`}>
              {item.description}
            </p>

            <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#F2F4F7]">
              <button 
                onClick={() => router.push(`/vacancy/${item.id}`)}
                className={`font-bold flex items-center gap-1 hover:gap-2 transition-all ${
                  item.status === "Показать" ? "text-[#FFBB00]" : "text-gray-400"
                }`}
              >
                Подробнее <span className="text-xl">›</span>
              </button>
              
              <div className="flex gap-1">
                <button 
                  onClick={() => deleteVacancy(item.id)}
                  className="p-2.5 text-[#98A2B3] hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                >
                  <Trash size="20" color="#98A2B3" variant="Linear" />
                </button>

                <button 
                  onClick={() => router.push(`/vacancy/edit/${item.id}`)}
                  className="p-2.5 text-[#FFBB00] hover:bg-orange-50 border-2 border-[#FFE6B6] rounded-full transition-all"
                >
                  <Edit size="20" color="#FFBB00" variant="Bold" />
                </button>

                <button 
                  onClick={() => handleToggleStatus(item.id, item.status)}
                  className={`p-2.5 border-2 rounded-full transition-all bg-white ${
                    item.status === "Показать" 
                      ? "text-[#FFBB00] border-[#FFE6B6] hover:bg-orange-50" 
                      : "text-[#EF4444] border-red-100 hover:bg-red-50"
                  }`}
                >
                  {item.status === "Показать" ? (
                    <Eye size="20" color="#FFBB00" variant="Bold" />
                  ) : (
                    <EyeSlash size="20" color="#EF4444" variant="Bold" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

        {totalPages > 1 && (
        <div className="flex justify-end items-center gap-3 mt-14">
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-[#FFBB00] bg-white disabled:opacity-30 transition-all hover:bg-orange-50"
          >
            <ArrowLeft2 color="#FFBB00" size="18" />
          </button>
    
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`w-10 h-10 rounded-full font-bold text-sm transition-all ${
                page === currentPage 
                  ? "bg-[#FFBB00] text-white shadow-lg shadow-orange-200" 
                  : "bg-white text-[#98A2B3] border border-[#D1D5DB] hover:border-[#FFBB00]"
              }`}
            >
              {page}
            </button>
          ))}
    
          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="w-10 h-10 flex items-center justify-center rounded-full border border-[#FFBB00] bg-white disabled:opacity-30 transition-all hover:bg-orange-50"
          >
            <ArrowRight2 color="#FFBB00" size="18" />
          </button>
        </div>
      )}
    </main>
  );
}
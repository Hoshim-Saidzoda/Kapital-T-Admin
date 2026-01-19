"use client";

import { useRouter, useParams } from "next/navigation";
import { useGetVacancyByIdQuery } from "@/features/vacancy/vacancyApi";
import { ArrowLeft2, Location, Briefcase, CalendarTick } from "iconsax-react";

export default function VacancyDetailsPage() {
  const router = useRouter();
  const { id } = useParams();
  
  const { data: vacancy, isLoading } = useGetVacancyByIdQuery(id as string);

  if (isLoading) return <div className="p-10 text-center font-bold">Загрузка вакансии...</div>;
  if (!vacancy) return <div className="p-10 text-center">Вакансия не найдена</div>;

  return (
    <main className="p-10 bg-[#F9FAFB] min-h-screen flex justify-center">
      <div className="w-full max-w-[850px] bg-white rounded-[40px] border border-[#F2F4F7] shadow-sm overflow-hidden">
        
        <div className="p-8 border-b border-[#F2F4F7] flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => router.back()}
              className="w-10 h-10 rounded-full border border-[#F2F4F7] flex items-center justify-center hover:bg-gray-50 transition-all"
            >
              <ArrowLeft2 size="20" color="#FFBB00" />
            </button>
            <h1 className="text-2xl font-bold text-[#101828]">Детали вакансии</h1>
          </div>
          
          <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${
            vacancy.status === 'Показать' ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-400'
          }`}>
            {vacancy.status === 'Показать' ? 'Активная' : 'В архиве'}
          </span>
        </div>

        <div className="p-10">
          <h2 className="text-4xl font-extrabold text-[#101828] mb-8 leading-tight">
            {vacancy.title}
          </h2>

          <div className="grid grid-cols-3 gap-4 mb-10">
            <div className="bg-[#F9FAFB] p-5 rounded-3xl border border-[#F2F4F7]">
              <div className="flex items-center gap-2 text-[#98A2B3] mb-2">
                <Location size="18" variant="Bold" />
                <span className="text-xs font-bold uppercase tracking-wider">Локация</span>
              </div>
              <p className="text-[#101828] font-bold text-lg">{vacancy.location}</p>
            </div>

            <div className="bg-[#F9FAFB] p-5 rounded-3xl border border-[#F2F4F7]">
              <div className="flex items-center gap-2 text-[#98A2B3] mb-2">
                <Briefcase size="18" variant="Bold" />
                <span className="text-xs font-bold uppercase tracking-wider">Опыт работы</span>
              </div>
              <p className="text-[#101828] font-bold text-lg">{vacancy.experience}</p>
            </div>

            <div className="bg-[#F9FAFB] p-5 rounded-3xl border border-[#F2F4F7]">
              <div className="flex items-center gap-2 text-[#98A2B3] mb-2">
                <CalendarTick size="18" variant="Bold" />
                <span className="text-xs font-bold uppercase tracking-wider">Опубликовано</span>
              </div>
              <p className="text-[#101828] font-bold text-lg">{vacancy.date || "Не указана"}</p>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#101828] mb-4">Описание и требования</h3>
            <div className="text-[#667085] text-lg leading-relaxed whitespace-pre-line bg-white p-2">
              {vacancy.description}
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-[#F2F4F7] flex gap-4">
            <button 
              onClick={() => router.push(`/vacancy/edit/${vacancy.id}`)}
              className="flex-1 py-4 bg-[#FFBB00] text-white rounded-2xl font-bold hover:bg-[#e6a800] transition-all"
            >
              Редактировать
            </button>
            <button 
              onClick={() => router.back()}
              className="flex-1 py-4 bg-white border border-[#F2F4F7] text-[#667085] rounded-2xl font-bold hover:bg-gray-50 transition-all"
            >
              Закрыть
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
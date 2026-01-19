"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useGetVacancyByIdQuery, useUpdateVacancyMutation } from "@/features/vacancy/vacancyApi";
import { VacancyItem } from "@/features/vacancy/vacancyApi";
import toast from "react-hot-toast";
import { ArrowLeft2, CalendarTick } from "iconsax-react";

export default function EditVacancyPage() {
  const router = useRouter();
  const { id } = useParams();
  
  const { data: vacancy, isLoading: isFetching } = useGetVacancyByIdQuery(id as string);
  const [updateVacancy, { isLoading: isUpdating }] = useUpdateVacancyMutation();

  const [formData, setFormData] = useState<Partial<VacancyItem>>({
    title: "",
    experience: "",
    location: "",
    date: "",
    status: "Показать",
    description: ""
  });

  useEffect(() => {
    if (vacancy) {
      setFormData({
        title: vacancy.title || "",
        experience: vacancy.experience || "",
        location: vacancy.location || "",
        date: vacancy.date || "",
        status: vacancy.status || "Показать",
        description: vacancy.description || ""
      });
    }
  }, [vacancy]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateVacancy({ id: id as string, ...formData }).unwrap();
      toast.success("Изменения сохранены!");
      router.push("/vacancy");
    } catch (error) {
      toast.error("Не удалось обновить вакансию");
    }
  };

  if (isFetching) return <div className="p-10 text-center font-bold">Загрузка данных...</div>;

  return (
    <main className="p-10 bg-[#F9FAFB] min-h-screen flex justify-center">
      <div className="w-full max-w-[700px]">
        
        <div className="flex items-center gap-6 mb-8">
          <button 
            type="button"
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full border border-[#F2F4F7] flex items-center justify-center bg-white hover:bg-gray-50 transition-all"
          >
            <ArrowLeft2 size="20" color="#FFBB00" />
          </button>
          <h1 className="text-[28px] font-bold text-[#101828]">Редактировать вакансию</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            required
            placeholder="Название"
            className="w-full px-6 py-4 rounded-2xl border border-[#F2F4F7] bg-white outline-none focus:ring-1 focus:ring-[#FFBB00] text-[#101828]"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
          />

          <input
            type="text"
            required
            placeholder="Опыт работы"
            className="w-full px-6 py-4 rounded-2xl border border-[#F2F4F7] bg-white outline-none focus:ring-1 focus:ring-[#FFBB00] text-[#101828]"
            value={formData.experience}
            onChange={(e) => setFormData({...formData, experience: e.target.value})}
          />

          <div className="relative">
            <select
              required
              className="w-full px-6 py-4 rounded-2xl border border-[#F2F4F7] bg-white outline-none focus:ring-1 focus:ring-[#FFBB00] text-[#101828] appearance-none cursor-pointer"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
            >
              <option value="" disabled>Выберите город</option>
              <option value="Душанбе">Душанбе</option>
              <option value="Худжанд">Худжанд</option>
              <option value="Бохтар">Бохтар</option>
            </select>
            <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-[#98A2B3] text-[10px]">▼</div>
          </div>

          <div className="relative">
            <input
              type="text"
              className="w-full px-6 py-4 rounded-2xl border border-[#F2F4F7] bg-white outline-none text-[#98A2B3]"
              value={formData.date}
              readOnly
            />
            <CalendarTick size="20" color="#98A2B3" className="absolute right-6 top-1/2 -translate-y-1/2" />
          </div>

          <div className="flex items-center gap-6 py-2">
            <span className="text-[18px] font-bold text-[#101828]">Статус</span>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setFormData({...formData, status: "Показать"})}
                className={`px-6 py-2 rounded-full border flex items-center gap-2 transition-all ${
                  formData.status === "Показать" ? "border-[#FFBB00] text-[#101828]" : "border-[#F2F4F7] text-[#98A2B3]"
                }`}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${formData.status === "Показать" ? "border-[#FFBB00]" : "border-[#D0D5DD]"}`}>
                  {formData.status === "Показать" && <div className="w-2 h-2 bg-[#FFBB00] rounded-full" />}
                </div>
                Показать
              </button>
              <button
                type="button"
                onClick={() => setFormData({...formData, status: "Скрыть"})}
                className={`px-6 py-2 rounded-full border flex items-center gap-2 transition-all ${
                  formData.status === "Скрыть" ? "border-[#FFBB00] text-[#101828]" : "border-[#F2F4F7] text-[#98A2B3]"
                }`}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${formData.status === "Скрыть" ? "border-[#FFBB00]" : "border-[#D0D5DD]"}`}>
                  {formData.status === "Скрыть" && <div className="w-2 h-2 bg-[#FFBB00] rounded-full" />}
                </div>
                Скрыть
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#F2F4F7] rounded-[24px] overflow-hidden focus-within:ring-1 focus-within:ring-[#FFBB00]">
            <div className="flex items-center gap-4 px-6 py-3 border-b border-[#F2F4F7] bg-[#FAFAFA] text-[#101828]">
               <span className="text-sm font-medium">Normal</span>
               <div className="w-px h-4 bg-[#D0D5DD]" />
               <button type="button" className="font-bold">B</button>
               <button type="button" className="italic">I</button>
               <button type="button" className="underline">U</button>
               <button type="button">🔗</button>
            </div>
            <textarea
              required
              className="w-full p-6 outline-none text-[#101828] h-48 resize-none"
              placeholder="Описание вакансии"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="flex flex-col gap-3 pt-4">
            <button
              type="submit"
              disabled={isUpdating}
              className="w-full py-4 bg-[#FFBB00] text-white rounded-2xl font-bold hover:bg-[#e6a800] transition-all disabled:opacity-50"
            >
              {isUpdating ? "Сохранение..." : "Сохранить изменения"}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="w-full py-4 bg-white border border-[#FFBB00] text-[#FFBB00] rounded-2xl font-bold hover:bg-orange-50 transition-all"
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
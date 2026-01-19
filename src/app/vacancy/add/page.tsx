"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAddVacancyMutation } from "@/features/vacancy/vacancyApi";
import { VacancyItem } from "@/features/vacancy/vacancyApi";
import toast from "react-hot-toast";
import { ArrowLeft2, CalendarTick } from "iconsax-react";

export default function AddVacancyPage() {
  const router = useRouter();
  const [addVacancy, { isLoading }] = useAddVacancyMutation();

  const [formData, setFormData] = useState<Partial<VacancyItem>>({
    title: "",
    experience: "",
    location: "",
    date: new Date().toLocaleDateString("ru-RU"),
    status: "Показать",
    description: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addVacancy(formData).unwrap();
      toast.success("Вакансия сохранена!");
      router.push("/vacancy");
    } catch (error) {
      toast.error("Ошибка при сохранении");
    }
  };

  return (
    <main className="p-10   min-h-screen flex justify-center">
      <div className="w-full max-w-[700px]">
        <div className="flex items-center gap-6 mb-8">
          <button 
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full border border-[#F2F4F7] flex items-center justify-center bg-white hover:bg-gray-50 transition-all"
          >
            <ArrowLeft2 size="20" color="#FFBB00" />
          </button>
          <h1 className="text-[28px] font-bold text-[#101828]">Добавить вакансию</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            placeholder="Название"
            className="w-full px-6 py-4 rounded-2xl border border-[#E5E7EB] bg-white outline-none focus:ring-1 focus:ring-[#FFBB00] text-[#667085]"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
          />

        <input
  type="text"
  placeholder="Опыт работы (в годах)"
  className="w-full px-6 py-4 rounded-2xl border border-[#E5E7EB] bg-white outline-none focus:ring-1 focus:ring-[#FFBB00] text-[#101828]"
  value={formData.experience}
  onChange={(e) => {
    const val = e.target.value.replace(/\D/g, "");
    setFormData({ ...formData, experience: val });
  }}
/>

          <div className="relative">
            <select
              className="w-full px-6 py-4 rounded-2xl border border-[#E5E7EB] bg-white outline-none focus:ring-1 focus:ring-[#FFBB00] text-[#667085] appearance-none cursor-pointer"
              value={formData.location}
              onChange={(e) => setFormData({...formData, location: e.target.value})}
            >
              <option value="" disabled>Город</option>
              <option value="Душанбе">Душанбе</option>
              <option value="Худжанд">Худжанд</option>
              <option value="Бохтар">Бохтар</option>
            </select>
            <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-[#98A2B3]">
              <span className="text-xs">▼</span>
            </div>
          </div>

          <div className="relative">
            <input
              type="text"
              placeholder="Дата публикации"
              className="w-full px-6 py-4 rounded-2xl border border-[#E5E7EB] bg-white outline-none text-[#667085]"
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
                  formData.status === "Показать" ? "border-[#FFBB00] bg-white text-[#101828]" : "border-[#F2F4F7] bg-white text-[#98A2B3]"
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
                  formData.status === "Скрыть" ? "border-[#FFBB00] bg-white text-[#101828]" : "border-[#F2F4F7] bg-white text-[#98A2B3]"
                }`}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${formData.status === "Скрыть" ? "border-[#FFBB00]" : "border-[#D0D5DD]"}`}>
                  {formData.status === "Скрыть" && <div className="w-2 h-2 bg-[#FFBB00] rounded-full" />}
                </div>
                Скрыть
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-[24px] overflow-hidden">
            <div className="flex items-center gap-4 px-6 py-3 border-b border-[#F2F4F7] bg-[#FAFAFA] text-[#101828] text-sm">
              <span className="font-medium cursor-pointer">Normal</span>
              <div className="w-px h-4 bg-[#D0D5DD]" />
              <button type="button" className="font-bold">B</button>
              <button type="button" className="italic italic">I</button>
              <button type="button" className="underline underline">U</button>
              <button type="button">🔗</button>
              <div className="w-px h-4 bg-[#D0D5DD]" />
              <button type="button">≡</button>
              <button type="button">≡</button>
            </div>
            <textarea
              className="w-full p-6 outline-none text-[#667085] h-48 resize-none"
              placeholder="Описание"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="flex   gap-3 pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#FFBB00] text-white rounded-4xl font-bold hover:bg-[#e6a800] transition-all shadow-md"
            >
              Сохранить
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="w-full py-3 bg-white border border-[#FFBB00] text-[#FFBB00] rounded-4xl font-bold hover:bg-orange-50 transition-all"
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
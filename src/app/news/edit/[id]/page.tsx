"use client";

import { useState, useEffect, useRef } from "react";  
import { useRouter, useParams } from "next/navigation";
import { useGetNewsByIdQuery, useUpdateNewsMutation } from "@/features/news/newsApi";
import { NewsItem } from "@/features/news/newsApi";
import toast from "react-hot-toast";

export default function EditNewsPage() {
  const router = useRouter();
  const { id } = useParams();
  const fileInputRef = useRef<HTMLInputElement>(null);  
  
  const { data: newsItem, isLoading: isFetching } = useGetNewsByIdQuery(id as string);
  const [updateNews, { isLoading: isUpdating }] = useUpdateNewsMutation();

  const [formData, setFormData] = useState<Partial<NewsItem>>({
    title: "",
    shortDescription: "",
    imageUrl: "",
    date: "",
    status: "Показать"
  });

  useEffect(() => {
    if (newsItem) {
      setFormData({
        title: newsItem.title || "",
        shortDescription: newsItem.shortDescription || "",
        imageUrl: newsItem.imageUrl || "",
        date: newsItem.date || "",
        status: newsItem.status || "Показать"
      });
    }
  }, [newsItem]);

   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
         setFormData((prev) => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateNews({ id: id as string, ...formData }).unwrap();
      toast.success("Изменения сохранены!");
      router.push("/news");
    } catch (error) {
      toast.error("Не удалось обновить");
    }
  };

  if (isFetching) return <div className="p-10 text-center font-bold">Загрузка данных...</div>;

  return (
    <main className="p-10 bg-[#F9FAFB] min-h-screen">
      <div className="max-w-[800px] mx-auto bg-white p-8 rounded-[32px] shadow-sm border border-[#F2F4F7]">
        
        <div className="flex items-center gap-4 mb-10">
          <button 
            type="button"
            onClick={() => router.back()}
            className="w-12 h-12 rounded-full border border-[#F2F4F7] flex items-center justify-center hover:bg-gray-50 transition-all"
          >
            <span className="text-2xl text-[#101828]">‹</span>
          </button>
          <div>
            <h1 className="text-3xl font-bold text-[#101828]">Редактировать</h1>
            <div className="w-12 h-1 bg-[#FFBB00] mt-1 rounded-full"></div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-[#344054] mb-2 ml-1">Заголовок новости</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-5 py-4 rounded-2xl border border-[#F2F4F7] bg-[#F9FAFB] focus:bg-white focus:ring-2 focus:ring-[#FFBB00] outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#344054] mb-2 ml-1">Краткое описание</label>
            <textarea
              required
              value={formData.shortDescription}
              onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
              className="w-full px-5 py-4 rounded-2xl border border-[#F2F4F7] bg-[#F9FAFB] focus:bg-white focus:ring-2 focus:ring-[#FFBB00] outline-none h-32 transition-all resize-none"
            />
          </div>

           <div className="flex flex-col items-center p-6 border-2 border-dashed border-[#EAECF0] rounded-[24px] bg-[#F9FAFB]">
            <div className="relative w-full h-[300px] mb-4 overflow-hidden rounded-2xl shadow-inner bg-white border border-[#F2F4F7]">
              {formData.imageUrl ? (
                <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-400">Нет фото</div>
              )}
            </div>

             <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-6 py-2.5 bg-white border border-[#D0D5DD] text-[#344054] rounded-xl font-bold hover:bg-gray-50 transition-all shadow-sm flex items-center gap-2 active:scale-95"
            >
              📷 Изменить фото
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-[#344054] mb-2 ml-1">Дата публикации</label>
              <input
                type="text"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-5 py-4 rounded-2xl border border-[#F2F4F7] bg-[#F9FAFB] focus:bg-white focus:ring-2 focus:ring-[#FFBB00] outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#344054] mb-2 ml-1">Видимость</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                className="w-full px-5 py-4 rounded-2xl border border-[#F2F4F7] bg-[#F9FAFB] focus:bg-white focus:ring-2 focus:ring-[#FFBB00] outline-none transition-all cursor-pointer"
              >
                <option value="Показать">Опубликовано</option>
                <option value="Скрыть">Черновик (скрыть)</option>
              </select>
            </div>
          </div>

          <div className="flex gap-4 pt-6">
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 py-4 rounded-2xl border border-[#F2F4F7] font-bold text-[#667085] hover:bg-gray-50 transition-all"
            >
              Отмена
            </button>
            <button
              type="submit"
              disabled={isUpdating}
              className="flex-1 py-4 rounded-2xl bg-[#FFBB00] text-white font-bold hover:bg-[#e6a800] transition-all disabled:opacity-50 shadow-lg shadow-orange-100"
            >
              {isUpdating ? "Сохранение..." : "Обновить новость"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
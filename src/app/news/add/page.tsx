"use client";

import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useAddNewsMutation } from "@/features/news/newsApi";
import toast from "react-hot-toast";
import { useState, useRef } from "react";
import { Calendar } from "iconsax-react";

const toBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });

export default function AddNewsPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [addNews, { isLoading }] = useAddNewsMutation();
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const { register, handleSubmit, setValue, watch } = useForm({
    defaultValues: {
      title: "",
      shortDescription: "",
      content: "",
      status: "Показать",
      imageUrl: "",
      date: ""
    }
  });

  const currentStatus = watch("status");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.size <= 5 * 1024 * 1024) {
      const base64 = await toBase64(file);
      setImagePreview(base64);
      setValue("imageUrl", base64);
    } else {
      toast.error("Файл слишком большой");
    }
  };

  const onSubmit = async (data: any) => {
    try {
      await addNews(data).unwrap();
      toast.success("Новость добавлена");
      router.push("/news");
    } catch {
      toast.error("Ошибка сохранения");
    }
  };

  return (
    <main className="min-h-screen bg-white py-12 px-4 flex justify-center">
      <div className="w-full max-w-[720px]">

        <div className="flex items-center gap-5 mb-10">
          <button 
            type="button"
            onClick={() => router.back()}
            className="w-11 h-11 flex items-center justify-center border border-[#FFBB00] rounded-full transition-colors hover:bg-orange-50"
          >
            <span className="text-[#FFBB00] text-2xl pb-1">‹</span>
          </button>
          <h1 className="text-[36px] font-bold text-[#101828]">Добавить новость</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

          <div className="space-y-5">
            <input
              {...register("title", { required: true })}
              placeholder="Название"
              className="w-full h-[64px] px-6 border border-[#EAECF0] rounded-[16px] bg-[#F9FAFB] outline-none focus:border-[#FFBB00] text-[#667085] placeholder-[#98A2B3]"
            />
            <textarea
              {...register("shortDescription", { required: true })}
              placeholder="Краткое описание"
              className="w-full h-[140px] p-6 border border-[#EAECF0] rounded-[16px] bg-[#F9FAFB] outline-none resize-none text-[#667085] placeholder-[#98A2B3]"
            />
            <div className="relative">
              <input
                type="text"
                {...register("date")}
                placeholder="Дата публикации"
                className="w-full h-[64px] px-6 border border-[#EAECF0] rounded-[16px] bg-[#F9FAFB] outline-none text-[#667085] placeholder-[#98A2B3]"
              />
              <span className="absolute right-6 top-5 text-[#98A2B3]"><Calendar size="24" color="#9CA3AF" type="bulk" /></span>
            </div>
          </div>

          <div className="flex items-center gap-12 py-2">
            <span className="text-[20px] font-bold text-[#101828]">Статус</span>
            <div className="flex gap-4">
              {["Показать", "Скрыть"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setValue("status", s as any)}
                  className={`flex items-center gap-3 px-8 py-3 rounded-full border transition-all ${
                    currentStatus === s 
                    ? "border-[#FFBB00] bg-white shadow-[0px_4px_10px_rgba(255,187,0,0.1)]" 
                    : "border-[#EAECF0] bg-white"
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    currentStatus === s ? "border-[#FFBB00]" : "border-[#D0D5DD]"
                  }`}>
                    {currentStatus === s && <div className="w-2.5 h-2.5 bg-[#FFBB00] rounded-full" />}
                  </div>
                  <span className={`text-[18px] font-medium ${currentStatus === s ? "text-[#101828]" : "text-[#98A2B3]"}`}>
                    {s}
                  </span>
                </button>
              ))}
            </div>
          </div>

           <div className="border border-[#EAECF0] rounded-[24px] overflow-hidden">
            <div className="bg-[#F9FAFB] px-5 py-3 border-b border-[#EAECF0] flex gap-6">
               <span className="text-[#111827] font-bold">Normal</span>  
              <span className="text-[#111827] font-bold">B</span>
              <span className="text-[#111827] italic">I</span>
              <span className="text-[#111827] underline">U</span>
              <span className="text-[#111827]">🔗</span>
              <span className="text-[#111827]">≡</span>
            </div>
            <textarea
              {...register("content")}
              placeholder="Описание"
              className="w-full h-[240px] p-6 outline-none text-[#667085] placeholder-[#98A2B3]"
            />
          </div>

           <div 
            onClick={() => fileInputRef.current?.click()}
            className="h-[280px] border-2 border-dashed border-[#EAECF0] rounded-[32px] bg-[#F9FAFB] flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-all overflow-hidden"
          >
            <input type="file" hidden ref={fileInputRef} onChange={handleFileChange} accept="image/*" />
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="h-full w-full object-contain p-4" />
            ) : (
              <div className="text-center">
                <div className="w-16 h-16 bg-[#FFBB00] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-orange-100">
                  <span className="text-white text-3xl"><Calendar size="24" color="#5584FF" type="bulk" /></span>
                </div>
                <p className="text-[22px] font-bold text-[#101828] mb-1">Загрузить фото</p>
                <p className="text-[#98A2B3] text-sm">Размер файла не более 5 МБ</p>
              </div>
            )}
          </div>

           <div className="flex gap-5 pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 h-[64px] bg-[#FFBB00] text-white rounded-[16px] text-[20px] font-bold hover:bg-[#e6a800] transition-all shadow-lg shadow-orange-50"
            >
              Сохранить
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="flex-1 h-[64px] border border-[#FFBB00] text-[#FFBB00] rounded-[16px] text-[20px] font-bold hover:bg-orange-50 transition-all"
            >
              Отмена
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
"use client";

import { useRouter, useParams } from "next/navigation";
import { useGetNewsByIdQuery } from "@/features/news/newsApi";

export default function ViewNewsPage() {
  const router = useRouter();
  const { id } = useParams();
  const { data: news, isLoading } = useGetNewsByIdQuery(id as string);

  if (isLoading) return <div className="p-10 text-center font-bold">Загрузка...</div>;
  if (!news) return <div className="p-10 text-center">Новость не найдена</div>;

  return (
    <main className="p-10 bg-[#F9FAFB] min-h-screen">
      <div className="max-w-[900px] mx-auto bg-white rounded-[40px] overflow-hidden shadow-sm border border-[#F2F4F7]">
         <div className="relative h-[400px] w-full">
          <img src={news.imageUrl} alt="" className="w-full h-full object-cover" />
          <button 
            onClick={() => router.back()}
            className="absolute top-6 left-6 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-lg hover:bg-white transition-all"
          >
            <span className="text-2xl">‹</span>
          </button>
        </div>

         <div className="p-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-[#FFBB00]/10 text-[#FFBB00] px-4 py-1.5 rounded-full text-sm font-bold">
              {news.date}
            </span>
            <span className={`px-4 py-1.5 rounded-full text-sm font-bold ${news.status === 'Показать' ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-400'}`}>
              {news.status === 'Показать' ? 'Опубликовано' : 'Скрыто'}
            </span>
          </div>

          <h1 className="text-4xl font-extrabold text-[#101828] mb-6 leading-tight">
            {news.title}
          </h1>

          <p className="text-[#667085] text-lg leading-relaxed whitespace-pre-line">
            {news.shortDescription}
             {news.content && <><br /><br />{news.content}</>}
          </p>
        </div>
      </div>
    </main>
  );
}
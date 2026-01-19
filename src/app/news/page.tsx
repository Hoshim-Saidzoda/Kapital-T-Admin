"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useGetNewsQuery, useDeleteNewsMutation, useUpdateNewsMutation } from "@/features/news/newsApi";
import toast from "react-hot-toast";
import Image from "next/image";
import { DirectboxNotif, EyeSlash,  MessageEdit, Trash } from "iconsax-react";


export default function NewsPage() {
  const router = useRouter();
  const [page, setPage] = useState(1);
 
  const { data: newsData, isLoading, isFetching } = useGetNewsQuery(page);
  const [deleteNews] = useDeleteNewsMutation();
  const [updateNews] = useUpdateNewsMutation();

  const toggleStatus = async (item: any) => {
    const newStatus = item.status === "Показать" ? "Скрыть" : "Показать";
    try {
      await updateNews({ id: item.id, status: newStatus }).unwrap();
      toast.success(`Статус: ${newStatus}`);
    } catch {
      toast.error("Ошибка обновления");
    }
  };

  const totalCount = newsData?.totalCount || 0;
const totalPages = Math.ceil(totalCount / 6);

  if (isLoading) return <div className="p-10 text-center font-bold">Загрузка...</div>;

  return (
    <main className="p-10 bg-white min-h-screen">
      <div className="flex justify-between items-center mb-10 max-w-[1200px] mx-auto">
        <div className="relative">
          <h1 className="text-[40px] font-bold text-[#101828]">Новости</h1>
          <div className="w-16 h-1.5 bg-[#FFBB00] mt-2 rounded-full"></div>
        </div>
        
        <button 
          onClick={() => router.push("/news/add")}
          className="bg-[#FFBB00] text-white px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-[#e6a800] transition-all shadow-md"
        >
          <span className="text-2xl leading-none">+</span> Добавить
        </button>
      </div>

      <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-[1200px] mx-auto transition-opacity ${isFetching ? 'opacity-50' : 'opacity-100'}`}>
        {newsData?.data?.map((item: any) => (
          <div key={item.id} className={`bg-white rounded-4xl overflow-hidden border border-[#F2F4F7] shadow-sm ${item.status === 'Скрыть' ? 'opacity-60' : ''}`}>
            <div className="relative h-60">
<div className="relative h-60 w-full"> 
  <Image 
    src={item.imageUrl} 
    alt={item.title}
    fill 
    className="object-cover rounded-4xl p-2" 
    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  />
</div>           <div className="absolute top-4 left-4 bg-[#E8E7E7] text-black backdrop-blur-sm px-3 py-1.5 rounded-xl text-[14px] font-bold flex items-center gap-2">
  <DirectboxNotif size="20" color="#122" variant="TwoTone" /> 
  {item.date}
</div>
            </div>
            
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-3 text-[#101828] line-clamp-1">{item.title}</h2>
              <p className="text-[#667085] text-[16px] leading-relaxed mb-6 line-clamp-2">{item.shortDescription}</p>
              
              <div className="flex justify-between items-center">
                <button 
  onClick={() => router.push(`/news/${item.id}`)} 
  className="text-[#FFBB00] font-bold flex items-center gap-1 hover:underline"
>
  Подробнее <span className="text-xl">›</span>
</button>
                <div className="flex gap-3">
                  <button onClick={() => deleteNews(item.id)} className="p-2.5 
                  bg-[#F9FAFB] rounded-full hover:bg-red-50 text-[#98A2B3] hover:text-red-500 transition-colors"><Trash size="24" color="#9CA3AF" type="bulk" /></button>





<button 
  onClick={() => router.push(`/news/edit/${item.id}`)}  
  className="p-2.5   border-[#FFA900] border-2 rounded-full text-[#FFBB00] hover:bg-orange-50"
>
 <MessageEdit size="18" color="#FFA900" type="bulk" />
</button>                  <button 
                    onClick={() => toggleStatus(item)} 
                    className={`p-2.5 rounded-full border-[#FFA900] border-2 transition-all ${item.status === 'Показать' ? '  text-[#FFBB00]' : 'bg-[#F9FAFB] text-[#98A2B3]'}`}
                  >
                    <EyeSlash size="18" color="#FFBB00" type="bulk" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end max-w-7xl items-end gap-3 mt-12">
        <button 
          onClick={() => setPage(prev => Math.max(prev - 1, 1))}
          disabled={page === 1}
          className="w-12 h-12 rounded-full border border-[#FFBB00] text-[#98A2B3] flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 transition-all cursor-pointer"
        >
          <span className="text-xl font-bold">‹</span>
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => setPage(p)}
            className={`w-12 h-12 rounded-full font-bold text-[16px] transition-all shadow-sm cursor-pointer ${
              page === p 
              ? "bg-[#FFBB00] text-white shadow-[0_4px_14px_rgba(255,187,0,0.39)]" 
              : "text-[#98A2B3] hover:bg-[#F9FAFB] border border-transparent"
            }`}
          >
            {p}
          </button>
        ))}

        <button 
          onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
          disabled={page === totalPages}
          className="w-12 h-12 rounded-full border border-[#FFBB00] text-[#98A2B3] flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 transition-all cursor-pointer"
        >
          <span className="text-xl font-bold">›</span>
        </button>
      </div>
    </main>
  );
}
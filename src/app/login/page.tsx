"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLazyLoginQuery } from "../../features/auth/authApi";
import toast from "react-hot-toast";
import { useAppDispatch } from "@/lib/hooks";
import { setCredentials } from "../../features/auth/authSlice";
import { useRouter } from "next/navigation";

type LoginForm = {
  phone: string;
  password?: string;
  code?: string;
  newPassword?: string;
  confirmPassword?: string;
};

export default function LoginPage() {
   const [view, setView] = useState<"login" | "forgot" | "verify" | "reset" | "success">("login");
  
  const { register, handleSubmit, watch, reset } = useForm<LoginForm>();
  const [login, { isFetching }] = useLazyLoginQuery();
  const dispatch = useAppDispatch();
  const router = useRouter();

   const phoneNumber = watch("phone");
  const codeValue = watch("code");

  const onSubmit = async (data: LoginForm) => {
    if (view === "login") {
      try {
        const res = await login({ phone: data.phone!, password: data.password! }).unwrap();
        if (res.length === 0) return toast.error("Неверные данные");
        dispatch(setCredentials({ user: res[0], token: "mock-token" }));
        router.push("/news");
      } catch { toast.error("Ошибка сервера"); }
    } 
    else if (view === "forgot") setView("verify");
    else if (view === "verify") setView("reset");
    else if (view === "reset") {
       setView("success");
    }
  };

  const handleFinalClose = () => {
    setView("login");
    reset();
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#F9FAFB] p-4 relative">
      
       {view === "success" && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-6">
          <div className="bg-white rounded-[32px] p-10 w-full max-w-[400px] flex flex-col items-center shadow-2xl animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 bg-[#22C55E] rounded-full flex items-center justify-center mb-6">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <h3 className="text-[#101828] text-[20px] font-bold text-center mb-8">
              Ваш пароль успешно изменён!
            </h3>
            <button
              onClick={handleFinalClose}
              className="w-full bg-[#FFBB00] text-white py-4 rounded-[24px] font-bold text-lg hover:bg-[#e6a800] transition-all"
            >
              Понятно
            </button>
          </div>
        </div>
      )}

      {/* Основная карточка формы */}
      <div className={`bg-white p-10 rounded-[32px] shadow-sm w-full max-w-[450px] flex flex-col items-center transition-all ${view === "success" ? "blur-sm" : ""}`}>
        
        {/* Логотип */}
        <div className="flex items-center gap-3 mb-2">
           <div className="w-10 h-10 bg-[#101828] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">К</span>
           </div>
           <h2 className="text-[24px] font-black text-[#101828] uppercase tracking-tighter">
             КАПИТАЛ-Т
           </h2>
        </div>
        <div className="w-24 h-1 bg-[#FFBB00] rounded-full mb-8"></div>

        {/* Заголовки согласно макетам */}
        {view === "forgot" && (
          <p className="text-center text-[#101828] text-sm mb-8 leading-relaxed">
            На ваш номер телефона будет отправлен код для <br /> подтверждения
          </p>
        )}
        {view === "verify" && (
          <p className="text-center text-[#101828] text-sm mb-8 leading-relaxed">
            Введите код отправленный на номер <br /> 
            <span className="font-bold text-base">{phoneNumber || "888880101"}</span>
          </p>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col gap-5">
          
           {(view === "login" || view === "forgot") && (
            <input {...register("phone", { required: true })} placeholder="Телефон" className="w-full border border-[#F2F4F7] px-6 py-4 rounded-[20px] focus:outline-none focus:ring-2 focus:ring-[#FFBB00]" />
          )}

          {view === "login" && (
            <>
              <input {...register("password", { required: true })} type="password" placeholder="Пароль" className="w-full border border-[#F2F4F7] px-6 py-4 rounded-[20px] focus:outline-none focus:ring-2 focus:ring-[#FFBB00]" />
              <button type="button" onClick={() => setView("forgot")} className="text-[#FFBB00] text-sm font-bold self-center hover:underline">Забыли пароль?</button>
            </>
          )}

          {view === "verify" && (
            <>
              <input {...register("code", { required: true })} placeholder="Введите код" className="w-full border border-[#F2F4F7] text-center px-6 py-4 rounded-[20px] focus:outline-none focus:ring-2 focus:ring-[#FFBB00]" />
              <button type="button" className="text-[#FFBB00] text-sm font-bold hover:text-[#e6a800]">Отправить повторно</button>
            </>
          )}

          {view === "reset" && (
            <>
              <input {...register("newPassword", { required: true })} type="password" placeholder="Новый пароль" className="w-full border border-[#F2F4F7] px-6 py-4 rounded-[20px] focus:outline-none focus:ring-2 focus:ring-[#FFBB00]" />
              <input {...register("confirmPassword", { required: true })} type="password" placeholder="Повторите пароль" className="w-full border border-[#F2F4F7] px-6 py-4 rounded-[20px] focus:outline-none focus:ring-2 focus:ring-[#FFBB00]" />
            </>
          )}

           <div className="flex flex-col gap-4 mt-4">
            <button
              type="submit"
              className={`w-full py-4 rounded-[24px] font-bold text-lg transition-all shadow-lg shadow-orange-100 ${
                view === "verify" && !codeValue 
                  ? "bg-[#F2F4F7] text-[#98A2B3] cursor-not-allowed shadow-none" 
                  : "bg-[#FFBB00] text-white hover:bg-[#e6a800]"
              }`}
            >
              {view === "login" && "Войти"}
              {view === "forgot" && "Отправить"}
              {view === "verify" && "Продолжить"}
              {view === "reset" && "Подтвердить"}
            </button>

            {view !== "login" && (
              <button type="button" onClick={() => setView("login")} className="text-[#98A2B3] text-sm font-medium self-center hover:text-[#101828]">
                Вернуться назад
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type User = {
  id: number;
  email: string;
  role: string;
  fullName: string;
  phone: string;
};

type AuthState = {
  user: User | null;
  token: string | null;
};

 const getInitialAuth = () => {
  if (typeof window !== "undefined") {
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

     if (savedUser && savedUser !== "undefined") {
      try {
        return {
          token: savedToken,
          user: JSON.parse(savedUser),
        };
      } catch (e) {
         console.error("Ошибка парсинга пользователя из localStorage", e);
        localStorage.removeItem("user");
      }
    }
    
    return { token: savedToken, user: null };
  }
  return { token: null, user: null };
};

const initialState: AuthState = getInitialAuth();

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ user: User; token: string }>
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;

       localStorage.setItem("token", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    },
    logout: (state) => {
      state.user = null;
      state.token = null;

       localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
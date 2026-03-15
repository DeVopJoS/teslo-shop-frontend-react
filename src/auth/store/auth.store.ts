import type { User } from "@/interfaces/user.interface";
import { create } from "zustand";
import { loginAction } from "../actions/auth.action";
import { checkAuthAction } from "../actions/check-auth.action";
import { registerAction } from "../actions/register.action";

type AuthStatus = "authenticated" | "not-authenticated" | "checking";

type AuthState = {
  // Properties
  user: User | null;
  token: string | null;
  authStatus: AuthStatus;

  // Getters
  isAdmin: () => boolean;

  // Actions
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  checkAuthStatus: () => Promise<boolean>;
  register: (
    fullName: string,
    email: string,
    password: string,
  ) => Promise<boolean>;
};

export const useAuthStore = create<AuthState>()((set, get) => ({
  user: null,
  token: null,
  authStatus: "checking",

  isAdmin: () => {
    const roles = get().user?.roles || [];
    return roles.includes("admin");
  },

  login: async (email, password) => {
    try {
      const data = await loginAction(email, password);
      localStorage.setItem("token", data.token);

      set({ user: data.user, token: data.token, authStatus: "authenticated" });

      return true;

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      localStorage.removeItem("token");
      set({ user: null, token: null, authStatus: "not-authenticated" });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem("token");
    set({ token: null, user: null, authStatus: "not-authenticated" });
  },

  checkAuthStatus: async () => {
    try {
      const { token, user } = await checkAuthAction();

      set({
        token: token,
        user: user,
        authStatus: "authenticated",
      });

      return true;

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      set({
        token: null,
        user: null,
        authStatus: "not-authenticated",
      });

      return false;
    }
  },

  register: async (fullName, email, password) => {
    const payload = {
      fullName,
      email,
      password,
    };

    try {
      const data = await registerAction(payload);

      set({
        user: data.user,
        token: data.token,
      });

      return true;
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error) {
      set({
        user: null,
        token: null,
        authStatus: "not-authenticated",
      });

      return false;
    }
  },
}));

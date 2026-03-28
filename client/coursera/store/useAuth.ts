import { create } from "zustand";
import Cookies from "js-cookie";
import axios from "axios";
import { User } from "@/types";

interface UseAuthType {
  user: null | User;
  getUser: () => void;
}

export const useAuth = create<UseAuthType>((set, get) => ({
  user: null,
  async getUser() {
    const token = Cookies.get("token");
    if (!token) return;
    const response = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.statusText == "OK") {
      set({ user: response.data.user });
    } else {
      console.error("Error While Signin");
    }
  },
}));

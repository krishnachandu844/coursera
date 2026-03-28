import { create } from "zustand";
import Cookies from "js-cookie";
import axios from "axios";

export interface Course {
  id: string;
  title: string;
  description: string;
  // longDescription: string;
  price: number;
  imagelink: string;
  category: string;
  rating: number;
}

interface useCourseType {
  courses: Course[];
  filteredCourses: Course[];
  getCourses: () => void;
  setFilteredCourses: (data: Course[]) => void;
}

export const useCourse = create<useCourseType>((set, get) => ({
  courses: [],
  filteredCourses: [],
  async getCourses() {
    const token = Cookies.get("token");
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/courses`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    const data = response.data.courses;
    set({ courses: data, filteredCourses: data });
  },
  setFilteredCourses: (data) => set({ filteredCourses: data }),
}));

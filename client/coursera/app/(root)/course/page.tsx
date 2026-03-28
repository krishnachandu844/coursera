"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useCallback, useState } from "react";

import Courses from "./_components/Courses";
import { useAuth } from "@/store/useAuth";
import { useCourse } from "@/store/useCourse";

type Props = {};
const categories = ["All", "Full Stack", "Frontend", "AI/ML", "Web Dev", "DSA"];

const Course = (props: Props) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [text, setText] = useState("");
  const courses = useCourse((s) => s.courses);
  const setFilteredCourses = useCourse((s) => s.setFilteredCourses);

  const handleActiveCategory = (cat: string) => {
    setActiveCategory(cat);
    if (cat == "All") {
      setFilteredCourses(courses);
    } else {
      const filterCourses = courses.filter((c) => c.category == cat);
      setFilteredCourses(filterCourses);
    }
  };

  const onClickSearch = useCallback(() => {
    const filterCourses = courses.filter((c) =>
      c.title.toLowerCase().includes(text.toLowerCase()),
    );
    setFilteredCourses(filterCourses);
  }, [text]);

  return (
    <div className='min-h-dvh flex justify-center bg-gray-50'>
      <div className='w-300 py-12'>
        <div className='text-center space-y-2 mb-8'>
          <h1 className='text-4xl font-semibold'>Our Courses</h1>
          <p className='text-muted-foreground'>
            Level up your skills with expert-led, project-based learning
          </p>
        </div>
        <div className='mx-auto mb-8 flex max-w-xl items-center gap-2'>
          <div className='flex-1'>
            <div className='flex'>
              <Input
                placeholder='Search courses...'
                className=''
                onChange={(e) => {
                  setText(e.target.value);
                }}
              />
              <Button onClick={onClickSearch}>
                <Search />
              </Button>
            </div>
          </div>
        </div>
        <div className='mb-8 flex flex-wrap items-center justify-center gap-2'>
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "outline"}
              size='sm'
              onClick={() => handleActiveCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
        <div className='w-full'>
          <Courses />
        </div>
      </div>
    </div>
  );
};

export default Course;

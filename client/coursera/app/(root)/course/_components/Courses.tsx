"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useCourse } from "@/store/useCourse";
import { Spinner } from "@/components/ui/spinner";

type Props = {};

const Courses = (props: Props) => {
  const filterdCourses = useCourse((s) => s.filteredCourses);
  const getCourses = useCourse((s) => s.getCourses);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCourses = async () => {
      if (filterdCourses.length === 0) {
        setLoading(true);
        await getCourses();
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return (
      <div className='flex items-center justify-center py-8'>
        <Spinner className='text-primary size-12' />
      </div>
    );
  }

  return (
    <>
      {filterdCourses.length == 0 ? (
        <div className='text-2xl font-semibold text-center pt-52'>
          <h1>No Courses Found.</h1>
        </div>
      ) : (
        <div className='grid sm:grid-cols-2 md:grid-cols-3 gap-4 p-4'>
          {filterdCourses.map((course) => (
            <Card
              key={course.id}
              className='relative cursor-pointer hover:-translate-y-1 transition-all duration-300'
            >
              <img
                src={course.imagelink}
                alt={course.title}
                className='w-fit h-fit object-contain'
              />
              <Badge className='absolute top-3 left-2'>{course.category}</Badge>
              <div className='p-3 space-y-4'>
                <h1 className='text-xl font-semibold'>{course.title}</h1>
                <p>{course.description}</p>
                <div className='flex justify-between'>
                  <p className='font-semibold text-xl'>₹{course.price}</p>
                  <Button>Enroll</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </>
  );
};

export default Courses;

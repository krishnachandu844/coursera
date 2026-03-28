"use client";
import { Button } from "@/components/ui/button";
import { Pencil, PlusIcon, Trash } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import axios from "axios";
import Cookies from "js-cookie";
import { Course, useCourse } from "@/store/useCourse";
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner";

type Props = {};

const ManageCourses = (props: Props) => {
  const [course, setCourse] = useState({
    id: "",
    title: "",
    imagelink: "",
    category: "Full Stack",
    description: "",
    price: 0,
    rating: 0,
  });
  const [open, setOpen] = useState(false);
  const [edit, setIsEdit] = useState(false);
  const [loading, setLoading] = useState(false);
  const filterdCourses = useCourse((s) => s.filteredCourses);
  const setFilteredCourses = useCourse((s) => s.setFilteredCourses);
  const getCourses = useCourse((s) => s.getCourses);
  const token = Cookies.get("token");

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

  const onDeleteCourse = async (courseId: string) => {
    const response = await axios.delete(
      `${process.env.NEXT_PUBLIC_BASE_URL}/deleteCourse/${courseId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    toast.success(response.data.message);
    getCourses();
  };

  const handleCourse = async (option: string) => {
    const { title, description, imagelink, price, category, rating } = course;
    if (
      title.trim() === "" ||
      description.trim() === "" ||
      imagelink.trim() === ""
    ) {
      toast.error("Please fill in all fields!");
      return;
    }
    if (price <= 0 || rating < 1 || rating > 5) {
      toast.error("Please enter a valid price and rating!");
      return;
    }
    if (option == "add") {
      setLoading(true);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/addCourse`,
        { title, description, imagelink, price, category, rating },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setLoading(false);
      setOpen(false);
      toast.success(response.data.message);
      getCourses();
    } else if (option == "save") {
      setLoading(true);
      const response = await axios.put(
        `${process.env.NEXT_PUBLIC_BASE_URL}/updateCourse/${course.id}`,
        { title, description, imagelink, price, category, rating },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const updatedCourses = filterdCourses.map((x) => {
        if (x.id == course.id) {
          return {
            id: course.id,
            title: course.title,
            imagelink: course.imagelink,
            category: course.category,
            description: course.description,
            price: course.price,
            rating: course.rating,
          };
        } else {
          return x;
        }
      });
      setFilteredCourses(updatedCourses);
      setOpen(false);
      setLoading(false);
      toast.success(response.data.message);
    }
  };

  const triggerEditCourse = async (course: Course) => {
    setOpen(true);
    setIsEdit(true);
    setCourse({ ...course });
  };

  return (
    <div className='min-h-dvh flex justify-center bg-gray-100'>
      <div className='w-300 py-10 space-y-5'>
        <div className='flex justify-between items-center'>
          <div className='space-y-2'>
            <h1 className='text-4xl font-semibold'>Manage Courses</h1>
            <p className=''>Add, edit or remove courses</p>
          </div>
          <div>
            <Button
              size={"lg"}
              onClick={() => {
                setOpen(true);
                setCourse({
                  id: "",
                  title: "",
                  imagelink: "",
                  category: "Full Stack",
                  description: "",
                  price: 0,
                  rating: 0,
                });
                setIsEdit(false);
              }}
            >
              <PlusIcon />
              Add Course
            </Button>
          </div>
        </div>
        {/* Table Content */}
        {loading ? (
          <div className='flex items-center justify-center py-8'>
            <Spinner className='text-primary size-12' />
          </div>
        ) : (
          <Card>
            <CardContent>
              <Table cellSpacing={32}>
                {/* Table Headings */}
                <TableHeader className='border-b'>
                  <TableRow>
                    <TableHead className='font-bold'>Course</TableHead>
                    <TableHead className='font-bold'>Category</TableHead>
                    <TableHead className='font-bold'>Price</TableHead>
                    <TableHead className='font-bold'>Rating</TableHead>
                    <TableHead className='font-bold'>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                {/* Table Body */}
                <TableBody className='font-semibold'>
                  {filterdCourses.map((course) => (
                    <TableRow key={course.id}>
                      <TableCell className='p-4'>
                        <div className='flex items-center gap-3'>
                          <img
                            src={course.imagelink}
                            className='w-14 h-10 rounded-xl object-cover'
                          />
                          <span className='text-base'>{course.title}</span>
                        </div>
                      </TableCell>
                      <TableCell>{course.category}</TableCell>
                      <TableCell>Rs.{course.price}</TableCell>
                      <TableCell>{course.rating}</TableCell>
                      <TableCell>
                        <div className='flex gap-2'>
                          <Button
                            variant={"ghost"}
                            className='hover:bg-primary hover:text-white'
                            onClick={() => {
                              triggerEditCourse(course);
                            }}
                          >
                            <Pencil />
                          </Button>
                          <Button
                            variant={"destructive"}
                            onClick={() => {
                              onDeleteCourse(course.id);
                            }}
                          >
                            <Trash />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
        {/* modal */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className='max-h-[80vh] sm:max-w-xl'>
            <DialogHeader>
              <DialogTitle className={"text-xl font-semibold"}>
                {edit ? "Edit Course" : "Add Course"}
              </DialogTitle>
            </DialogHeader>
            <div className='space-y-3'>
              <div className='flex gap-2 w-full'>
                <div className='space-y-2 flex-1'>
                  <Label htmlFor='title'>Title</Label>
                  <Input
                    id='title'
                    value={course.title}
                    onChange={(e) => {
                      setCourse((prev) => ({
                        ...prev,
                        title: e.target.value,
                      }));
                    }}
                  />
                </div>
                <div className='space-y-2 flex-1'>
                  <Label htmlFor='category'>Category</Label>
                  <Select
                    id='category'
                    value={course.category}
                    onValueChange={(value) => {
                      setCourse((prev) => ({
                        ...prev,
                        category: value!,
                      }));
                    }}
                  >
                    <SelectTrigger className='w-full'>
                      <SelectValue placeholder='Course Type' />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectItem value='Full Stack'>Full Stack</SelectItem>
                        <SelectItem value='Frontend'>Frontend</SelectItem>
                        <SelectItem value='AI/ML'>AI/ML</SelectItem>
                        <SelectItem value='Web Dev'>Web Dev</SelectItem>
                        <SelectItem value='DSA'>DSA</SelectItem>
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {/* ImageLink */}
              <div className='space-y-2'>
                <Label>imagelink</Label>
                <Input
                  value={course.imagelink}
                  onChange={(e) => {
                    setCourse((prev) => ({
                      ...prev,
                      imagelink: e.target.value,
                    }));
                  }}
                />
              </div>
              <div className='space-y-2'>
                <Label htmlFor='description'>Description</Label>
                <Textarea
                  id='description'
                  value={course.description}
                  onChange={(e) => {
                    setCourse((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }));
                  }}
                />
              </div>
              <div className='flex gap-2 w-full'>
                <div className='space-y-2 flex-1'>
                  <Label htmlFor='price'>Price</Label>
                  <Input
                    id='price'
                    type='number'
                    min='0'
                    placeholder='Enter price (₹)'
                    value={course.price}
                    onChange={(e) =>
                      setCourse((prev) => ({
                        ...prev,
                        price: Number(e.target.value),
                      }))
                    }
                  />
                </div>
                <div className='space-y-2 flex-1'>
                  <Label htmlFor='rating'>Rating</Label>
                  <Input
                    id='rating'
                    type='number'
                    min={1}
                    max={5}
                    step={0.5}
                    placeholder='Rating (1-5)'
                    value={course.rating}
                    onChange={(e) =>
                      setCourse((prev) => ({
                        ...prev,
                        rating: parseFloat(e.target.value),
                      }))
                    }
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button
                type='submit'
                onClick={() => handleCourse(edit ? "save" : "add")}
              >
                {loading ? (
                  <span className='flex items-center gap-x-2'>
                    <Spinner />
                    ...Processing
                  </span>
                ) : edit ? (
                  "Save Changes"
                ) : (
                  "Add Course"
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default ManageCourses;

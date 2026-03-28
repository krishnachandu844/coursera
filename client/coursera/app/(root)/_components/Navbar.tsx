"use client";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/store/useAuth";
import {
  ArrowLeft,
  BookOpen,
  Ghost,
  GraduationCap,
  Shield,
  Users,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useEffect } from "react";

export default function Navbar() {
  const router = useRouter();
  const user = useAuth((s) => s.user);
  const getUser = useAuth((s) => s.getUser);

  useEffect(() => {
    getUser();
  }, []);

  return (
    <nav className='z-50 sticky top-0 border-b p-3 flex justify-center w-full font-semibold bg-card/80 backdrop-blur-xl'>
      <div className='flex justify-between w-300'>
        <div className='flex items-center gap-x-2'>
          <div className='bg-primary text-white p-2 rounded-3xl cursor-pointer'>
            <GraduationCap />
          </div>
          <h1 className='font-semibold text-xl'>CodeAcademy</h1>
        </div>
        <div className='space-x-4 flex items-center'>
          {user && user.role == "admin" ? (
            <>
              <Link href={"/course"}>
                <Button className='hover:bg-[#1F90BB] bg-transparent text-black hover:text-white'>
                  <BookOpen />
                  Courses
                </Button>
              </Link>
              <Link href={"/managecourses"}>
                <Button className='hover:bg-[#1F90BB] bg-transparent text-black hover:text-white'>
                  <Shield />
                  Manage Courses
                </Button>
              </Link>
              <Link href={"/adminusers"}>
                <Button className='hover:bg-[#1F90BB] bg-transparent text-black hover:text-white'>
                  <Users />
                  Users
                </Button>
              </Link>
            </>
          ) : (
            <>
              <Link href={"/course"}>
                <Button className='hover:bg-[#1F90BB] bg-transparent text-black hover:text-white'>
                  <BookOpen />
                  Courses
                </Button>
              </Link>
              <Link href={"/managecourses"}>
                <Button className='hover:bg-[#1F90BB] bg-transparent text-black hover:text-white'>
                  Purchases
                </Button>
              </Link>
            </>
          )}

          {user ? (
            <div className='flex gap-x-2'>
              <Avatar>
                <AvatarImage src='https://github.com/shadcn.png' />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <Button
                variant={"destructive"}
                onClick={() => {
                  Cookies.remove("token");
                  window.location.href = "/";
                }}
              >
                <ArrowLeft />
                Log out
              </Button>
            </div>
          ) : (
            <>
              <Button
                variant={"ghost"}
                className='hover:bg-[#1F90BB] bg-transparent text-black hover:text-white'
                onClick={() => {
                  router.push("/signin");
                }}
              >
                Signin
              </Button>
              <Button
                onClick={() => {
                  router.push("/signup");
                }}
              >
                Signup
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

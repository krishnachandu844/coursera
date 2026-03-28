"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { GraduationCap } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Cookies from "js-cookie";
import { useAuth } from "@/store/useAuth";

type Props = {};

const Signin = (props: Props) => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const router = useRouter();

  const onClickSignin = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/signin`,
      {
        username: formData.username,
        password: formData.password,
      },
    );
    if (response.status == 201) {
      const { message, token } = response.data;

      Cookies.set("token", token);
      router.push("/course");
      setFormData({
        username: "",
        password: "",
      });
    } else {
      console.error("Error While Signin");
    }
  };

  return (
    <div className='min-h-dvh bg-gray-100 flex items-center justify-center'>
      <Card className='w-full max-w-md text-center px-2'>
        <CardHeader className='mt-8'>
          <Link
            href='/'
            className='mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary'
          >
            <GraduationCap className='h-7 w-7 text-primary-foreground' />
          </Link>
          <CardTitle className='text-2xl font-semibold'>Welcome Back</CardTitle>
          <CardDescription>
            Signin to continue your learning journey
          </CardDescription>
        </CardHeader>
        <CardContent className='space-y-4 mt-3'>
          <div className='space-y-2'>
            <Label htmlFor='username' className='font-semibold'>
              Username
            </Label>
            <Input
              id='username'
              type='text'
              placeholder='John Doe'
              onChange={(e) => {
                setFormData((prev) => ({
                  ...prev,
                  username: e.target.value,
                }));
              }}
              value={formData.username}
            />
          </div>
          <div className='space-y-2'>
            <Label htmlFor='password' className='font-semibold'>
              Password
            </Label>
            <Input
              id='password'
              type='password'
              placeholder='••••••••'
              onChange={(e) => {
                setFormData((prev) => ({
                  ...prev,
                  password: e.target.value,
                }));
              }}
              value={formData.password}
            />
          </div>
        </CardContent>
        <div className='p-4 space-y-2'>
          <Button className='w-full' size={"lg"} onClick={onClickSignin}>
            Signin
          </Button>
          <p>
            Don't have an account?{" "}
            <Link
              href={"/signup"}
              className='text-primary hover:underline hover:font-bold'
            >
              Sign up
            </Link>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default Signin;

"use client";
import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import axios from "axios";
import Cookies from "js-cookie";
import { User } from "@/types";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";

type Props = {};

const AdminUsers = (props: Props) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const token = Cookies.get("token");

  const getUsers = async () => {
    setLoading(true);
    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_BASE_URL}/users`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    if (response.statusText == "OK") {
      setLoading(false);
      setUsers(response.data.users);
    } else {
      console.error("Error getting Users");
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='container mx-auto w-300 py-8'>
        <div className='mb-6'>
          <h1 className='font-display text-3xl font-bold text-foreground'>
            Users
          </h1>
          <p className='text-muted-foreground'>
            Manage platform users and their roles
          </p>
        </div>
        {/* Table Content */}
        {loading ? (
          <div className='flex items-center justify-center py-8'>
            <Spinner className='text-primary size-12' />
          </div>
        ) : (
          <div>
            <Card>
              <CardContent>
                <Table cellSpacing={32}>
                  {/* Table Headings */}
                  <TableHeader className='border-b'>
                    <TableRow className='font-bold'>
                      <TableHead>User</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Joined</TableHead>
                    </TableRow>
                  </TableHeader>
                  {/* Table Body */}
                  <TableBody className='font-semibold'>
                    {users.map((u, i) => (
                      <TableRow key={i}>
                        <TableCell className='p-4'>
                          <div className='flex items-center gap-3'>
                            <Avatar className='h-8 w-8'>
                              <AvatarFallback
                                className={cn(
                                  "text-xs font-semibold",
                                  u.role === "admin" && "bg-primary text-white",
                                )}
                              >
                                {u.username
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <span className='font-medium text-foreground'>
                              {u.username}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>{u.email}</TableCell>
                        <TableCell>
                          {" "}
                          <Badge
                            variant={
                              u.role === "admin" ? "default" : "secondary"
                            }
                          >
                            {u.role}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date().toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;

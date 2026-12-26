'use client';
import { UserServiceInstance } from "@/Resources/User/Services/UserServices";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function UserManagementHome() {
    const [userData, setUser] = useState<any>([]);
    const {
    data: users,
    isLoading: usersLoading,
    refetch,
  } = useQuery({
    queryKey: ["all_users"],
    queryFn: async () => {
      const users = await UserServiceInstance.getAllUsers({});
    setUser(users);
      return users;
    },
  });


  return (
    <div className="pl-[10%] p-4">
     <div className="flex justify-between items-center mb-4">
         <h1>User Management</h1>
         <button>+ Add User</button>
     </div>
      <p className="text-xl">Welcome to the User Management page!</p>

    {
      usersLoading ?( <p>Loading users...</p>):
       <div className="overflow-x-auto">
      <table className="table w-full">
        <thead>
            <tr>
                {/* <th>Id</th> */}
                <th>Name</th>
                <th>Email</th>
                <th>Actions </th>
            </tr>
        </thead>
        <tbody className="text-black">
          {users && userData?.map((user: any) => (
            <tr key={user.id}>
              {/* <td>{user.id}</td> */}
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button className="btn btn-primary btn-sm bg-blue-500 hover:bg-blue-600 text-white px-2 py-1 rounded-sm">Edit</button>
                <button className="btn btn-danger btn-sm ml-2 bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded-sm">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    }
   
    </div>
  );
}
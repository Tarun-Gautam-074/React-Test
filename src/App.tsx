import React, { useState } from "react";
import { useForm } from "react-hook-form";
import UserList from "./components/UserList";
import type { User } from "./types";
import ApiUsers from "./components/ApiUsers";

interface FormValues {
  name: string;
  email: string;
}

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([
    { id: 1, name: "John Doe", email: "john@test.com" },
    { id: 2, name: "Sara Smith", email: "sara@test.com" },
    { id: 3, name: "Michael Brown", email: "michael@test.com" },
    { id: 4, name: "Emily Johnson", email: "emily@test.com" },
  ]);

  const {register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>();

  const onSubmit = (data: FormValues) => {

    const newUser: User = {
      id: Date.now(),
      name: data.name,
      email: data.email,
    };

    setUsers((prev) => [...prev, newUser]);
    reset(); 
  };

  const [showApiUsers, setShowApiUsers] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="w-full max-w-3xl">

        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          User List
        </h1>
        
        <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-xl shadow-md mb-8">
          
          <h2 className="text-xl font-semibold mb-4">Add User</h2>

          <div className="flex flex-col gap-4">
            
            <div>
              <input
                type="text"
                placeholder="Name"
                {...register("name", {
                  required: "Name is required",
                })}
                className="w-full border rounded-lg p-2 "
              />
              {errors.name && (
                <p className="text-red-500 text-sm">
                  {errors.name.message}
                </p>
              )}
            </div>
            
            <div>
              <input
                type="email"
                placeholder="Email"
                {...register("email", {
                  required: "Email is required",
                  validate: (value) =>
                    value.includes("@") || "Email must include @",
                })}
                className="w-full border rounded-lg p-2"
              />
              {errors.email && (
                <p className="text-red-500 text-sm">
                  {errors.email.message}
                </p>
              )}
            </div>

            <button type="submit" className="bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
              Add User
            </button>

          </div>
          
        </form>

        <UserList users={users} />

        <button
          onClick={() => setShowApiUsers((prev) => !prev)}
          className="mb-6 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition mt-4"
        >
          {showApiUsers ? "Hide API Users" : "Show API Users"}
        </button>

        {showApiUsers && <ApiUsers />}

      </div>
    </div>
  );
};

export default App;

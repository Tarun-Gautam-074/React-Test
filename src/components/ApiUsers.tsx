import { useEffect, useState } from "react";
import type { User } from "../types";
const ApiUsers: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Failed to fetch users");

        const data: User[] = await res.json();
        setUsers(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading)
    return (
      <p className="text-center text-gray-500 animate-pulse">
        Loading users...
      </p>
    );

  if (error)
    return (
      <p className="text-center text-red-500 font-semibold">
        {error}
      </p>
    );

  return (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {users.map((user) => (
      <div
        key={user.id}
        className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
      >
        <div className="flex flex-col gap-1 min-w-0">
          <p className="text-lg font-semibold text-gray-800 truncate">
            {user.name}
          </p>
          <p className="text-sm text-gray-500 truncate">
            {user.email}
          </p>
        </div>
      </div>
    ))}
  </div>
);

};

export default ApiUsers;

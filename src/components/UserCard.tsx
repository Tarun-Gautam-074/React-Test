import React from "react";
import type { User } from "../types";

interface UserProps {
  user: User;
}

const UserCard: React.FC<UserProps> = ({ user }) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold text-lg">
          {user.name.charAt(0)}
        </div>
        <div>
          <p className="text-lg font-semibold text-gray-800">
            {user.name}
          </p>
          <p className="text-sm text-gray-500">
            {user.email}
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserCard;

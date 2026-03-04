import { use } from "react";

const Objects = () => {
  const users = [
    { id: 1, name: "sanju", age: 32 },
    { id: 2, name: "vishal", age: 22 },
    { id: 3, name: "sarath", age: 26 },
  ];

  return (
    <div>
      <h1> Users List </h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} is {user.age}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Objects;

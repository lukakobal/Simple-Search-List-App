import { useState } from "react";
import "./styles.css";

export default function App() {
  const users = ["Luka", "Mark", "Anna", "John", "Sara", "David"];

  const [search, setSearch] = useState("");

  const filteredUsers = users.filter((user) =>
    user.toLocaleLowerCase().includes(search.toLocaleLowerCase())
  );

  return (
    <div className="app">
      <h1>User Search</h1>
      <input
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <ul>
        {filteredUsers.map((user, index) => (
          <li key={index}>{user}</li>
        ))}
      </ul>
    </div>
  );
}

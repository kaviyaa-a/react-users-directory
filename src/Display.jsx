import { useState } from "react";
import UserCard from "./UserCard";

const users = [
  { id: 1, name: "Leanne Graham", email: "Sincere@april.biz", city: "Gwenborough", company: "Romaguera-Crona" },
  { id: 2, name: "Ervin Howell", email: "Shanna@melissa.tv", city: "Wisokyburgh", company: "Deckow-Crist" },
  { id: 3, name: "Clementine Bauch", email: "Nathan@yesenia.net", city: "McKenziehaven", company: "Romaguera-Jacobson" }
];

export default function Display(){
const [search , setSearch] = useState('');

const filteredUser = users.filter(user => 
  user.name.toLowerCase().includes(search.toLowerCase())
);


  return(
    <>
      <div className="mt-3 text-center">
        <h3>User Card</h3>
        <input
        className="p-2 rounded-2 border" type="text" 
        placeholder="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        />
        <p>No user found</p>
        <button className="btn btn-primary ms-3">Search</button>
      </div>

       {filteredUser.length === 0 ? (
        <p className="text-center mt-3 text-muted">No user found</p>
      ) : (
        filteredUser.map((user) => (
          <UserCard
            key={user.id}
            name={user.name}
            email={user.email}
            city={user.city}
            company={user.company}
          />
        ))
      )}
    </>
  ) 

}
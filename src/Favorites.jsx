import { useEffect, useState } from "react";
import { useFavorite } from "./FavoriteContext";
import { Link } from "react-router";
import UserCard from "./UserCard";
import useUsers from "./useUser";

export default function Favorites() {
const {users, loading} = useUsers();
const {favorite, toggleFavorite} = useFavorite();

  const fillteredUser = users.filter((user) => favorite.includes(user.id))

  return (
    <div className="text-center">
        <h4>Favorites</h4>

        {loading && <p>Loading</p>}
        {!loading && fillteredUser.length === 0 && <p>No favorites yet</p>}

        {fillteredUser.map((user) => (
            <div key={user.id}>
                <Link to={`/users/${user.id}`} className="text-decoration-none text-reset">
                <UserCard 
                name={user.name}
                email={user.email}
                city={user.address.city}
                company={user.company.name} />
                </Link>

                <button onClick={() => toggleFavorite(user.id)}>★ Remove</button>
            </div>
        ))}
    </div>
  )
}



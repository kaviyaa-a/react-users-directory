import { useEffect, useState } from "react";
import UserCard from "./UserCard";
import { Link } from "react-router";
import { useFavorite } from "./FavoriteContext";
import useUsers from "./useUser";

export default function Users() {
const {users, error, loading, reload} = useUsers();

 const [search, setSearch] = useState('');

  const filetedUser = users.filter((user) => user.name.toLowerCase().includes(search.toLowerCase()))

  const {favorite, toggleFavorite} = useFavorite();

  return (
    <>
      <div className="text-center">
        <h4>Users</h4>
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} />
        
        {!loading && !error && filetedUser.length === 0 && 
        <p>No user found</p>}
        {loading && <p>Loading Users...</p>}
        {error && (
          <div>
            <p>{error}</p>
            <button className="btn btn-primary" onClick={reload}>
              Retry
            </button>
          </div>
        )}

        {filetedUser.map((user) => (
          <div key={user.id}>
          <Link to={`/users/${user.id}`}>
          <UserCard 
            key={user.id}
            name={user.name}
            email = {user.email}
            city={user.address.city}
            company={user.company.name}/>
            </Link>

            <button onClick={() => toggleFavorite(user.id)}>
              {favorite.includes(user.id) ? "★ Favorite" : "☆ Add to favorites"}</button>
            </div>
        ))}
      </div>
    </>
  );
}

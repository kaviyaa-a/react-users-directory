import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";

export default function UserDetails(){
    const {id} = useParams();
      const [users, setUsers] = useState(null);
      const [error, setError] = useState("");
      const [loading, setLoading] = useState(true);

      async function loadUser() {
          setError('');
          setLoading(true);
      
          try {
            const response = await fetch(
              `https://jsonplaceholder.typicode.com/users/${id}`,
            );
            const data = await response.json();
            setUsers(data);
          } catch (e) {
            setError("Failed to load users, Please try again");
          } finally {
            setLoading(false);
          }
        }
      
        useEffect(() => {
          loadUser();
        }, [id]);

    return (
        <>
        <Link to="/users"> Back to users </Link>
        {loading && <p>Loading Users...</p>}
        {error && <p>{error}</p>}
        
        {users && <div>
            <h4>Name : {users.name}</h4>
            <p>Email : {users.email}</p>
            <p>Phone : {users.phone}</p>
            <p>city : {users.address.city}</p>
            <p>Company : {users.company.name}</p>
        </div>}
        </>
    )
}
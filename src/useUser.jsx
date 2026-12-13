import { useEffect, useState } from "react";

export default function useUsers(){
      const [users, setUsers] = useState([]);
      const [error, setError] = useState("");
      const [loading, setLoading] = useState(true);

    
      async function loadUser() {
        setError('');
        setLoading(true);
    
        try {
          const response = await fetch(
            "https://jsonplaceholder.typicode.com/users",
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
      }, []);
    
      return {users, error, loading, reload: loadUser}
}
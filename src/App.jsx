import { Link, NavLink, Route, Routes } from "react-router"
import TodoPage from "./TodoPage"
import Users from "./Users"
import UserDetails from "./userDetails"
import { useTheme } from "./ThemeContext"
import { useFavorite } from "./FavoriteContext"
import Favorites from "./Favorites"

function Home(){
        return <h4 className="p-3">Home</h4>
}

function NotFound(){
    return <h6>Page Not Foung</h6>
}

const linkClass = ({ isActive }) =>
  isActive ? "fw-bold text-decoration-underline" : "text-decoration-none";

export default function App(){
    const {theme, toggleTheme} = useTheme();
    const {favorite} = useFavorite();
    return (
        <>
        <div className={theme === "dark" ? "bg-dark text-white min-vh-100" : "min-vh-100"}>
            <nav className="d-flex gap-3 p-3">
                <NavLink to="/" end className={linkClass}>Home</NavLink>
                <NavLink to="/todo" className={linkClass}>To-do</NavLink>
                <NavLink to="/users" className={linkClass}>Users</NavLink>
                <NavLink to="/favorites" className={linkClass}>Favorites ({favorite.length})</NavLink>
            </nav>

            <button onClick={toggleTheme}>{theme === "light" ? "Dark" : "Light"} Mode</button>

            <Routes>
                <Route path="/" element={<Home />}></Route>
                <Route path="/todo" element={<TodoPage />}></Route>
                <Route path="/users" element={<Users />}></Route>
                <Route path="*" element={<NotFound />}></Route>
                <Route path="users/:id" element={<UserDetails />}></Route>
                <Route path="/favorites" element={<Favorites />}></Route>
            </Routes>
            </div>
        </>
    )
}
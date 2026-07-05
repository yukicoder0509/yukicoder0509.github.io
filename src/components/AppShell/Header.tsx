import { NavLink } from "react-router";

export default function Header() {
    return (
        <div className="hidden h-20 w-full shrink-0 items-center justify-end gap-5 px-10 py-2.5 font-sans text-xl md:flex">
            <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? "font-bold" : "")}
            >
                About
            </NavLink>
            <NavLink
                to="/projects"
                className={({ isActive }) => (isActive ? "font-bold" : "")}
            >
                Projects
            </NavLink>
            <NavLink
                to="/talks"
                className={({ isActive }) => (isActive ? "font-bold" : "")}
            >
                Talks
            </NavLink>
            <NavLink
                to="/experience"
                className={({ isActive }) => (isActive ? "font-bold" : "")}
            >
                Experience
            </NavLink>
            <NavLink
                to="/calendar"
                className={({ isActive }) => (isActive ? "font-bold" : "")}
            >
                Calendar
            </NavLink>
        </div>
    );
}

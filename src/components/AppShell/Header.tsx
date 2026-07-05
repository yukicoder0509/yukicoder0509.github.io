import { NavLink } from "react-router";

export default function Header() {
    return (
        <div className="flex min-h-20 w-full shrink-0 flex-wrap items-center justify-end gap-x-5 gap-y-3 px-5 py-2.5 font-sans text-xl md:px-10">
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

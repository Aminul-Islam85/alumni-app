import { Link, NavLink } from "react-router-dom";

const Header = () => {
    return (
        <div className="navbar bg-base-200 px-4">
            <div className="flex-1">
                <Link to="/" className="text-lg font-semibold">Alumni App</Link>
            </div>
            <nav className="flex gap-4">
                <NavLink to="/" className="link">Home</NavLink>
                <NavLink to="/about" className="link">About</NavLink>
            </nav>

        </div>
    );
};
export default Header;
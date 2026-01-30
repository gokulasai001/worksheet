import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-blue-600 px-10 py-4 flex gap-10 shadow-md">
      <Link
        to="/"
        className="text-white font-semibold hover:text-yellow-300 transition duration-300"
      >
        Home
      </Link>

      <Link
        to="/login"
        className="text-white font-semibold hover:text-yellow-300 transition duration-300"
      >
        Login
      </Link>

      <Link
        to="/aboutus"
        className="text-white font-semibold hover:text-yellow-300 transition duration-300"
      >
        About Us
      </Link>
    </nav>
  );
}

export default Navbar;

import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow px-6 py-4 flex justify-between">

      <h1 className="font-bold text-blue-600">ShopReact</h1>

      <div className="flex gap-6 text-gray-700">

        <Link to="/">Home</Link>
        <Link to="/about">About</Link>

      </div>

    </nav>
  );
}

export default Navbar;
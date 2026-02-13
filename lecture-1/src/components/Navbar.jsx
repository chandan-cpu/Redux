import { ShoppingCart } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <nav className="bg-gray-500 text-white px-6 py-4 flex justify-between">

      <Link to="/" className="text-xl font-bold">
        MyShop
      </Link>

      <Link to="/cart" className="relative">

        <span className="ml-2 px-2 rounded-full text-sm relative">
          <ShoppingCart />
          <div className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
            {cartCount}
          </div>
        </span>
      </Link>

    </nav>
  );
}

export default Navbar;
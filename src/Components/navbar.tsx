import { NavLink } from "react-router-dom";
import { NavTabs } from "../models/constants";
import { FaCartShopping } from "react-icons/fa6";
import { IoMdSearch } from "react-icons/io";
import { useState } from "react";
import SideDrawer from "./sidedrawer";
import CartDrawer from "./tshirt/cartdrawer";
import { useCartStore } from "../store/cartstore";


const Navbar = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const {cartItems} = useCartStore();

  return (
    <>
      <nav className="container bg-gray-300 text-black font-medium shadow fixed z-40">
        <div className="flex bg-gray-300 items-center justify-center py-4 gap-10">
          {NavTabs?.map((navObj) => (
            <NavLink
              key={navObj?.name}
              className={({ isActive }) =>
                isActive ? "border-b-2 border-red-600" : "hover:text-red-600"
              }
              to={navObj?.to}
            >
              <li className="list-none">{navObj?.name}</li>
            </NavLink>
          ))}
        </div>

        {/* Right corner */}
        <div className="absolute top-1/2 right-4 transform -translate-y-1/2 flex items-center gap-4">
          {/* Search */}
          <div className="relative group hidden sm:block">
            <input
              type="text"
              placeholder="search"
              className="w-[200px] transition-all duration-300 rounded-full border border-gray-50 px-4 py-2 focus:outline-none focus:border-1 focus:border-primary items-center text-white"
            />
            <IoMdSearch className="hover:text-gray-300 text-gray-50 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3 cursor-pointer" />
          </div>

          {/* Cart */}
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center justify-center py-4 px-4 rounded-full group relative"
          >
            <FaCartShopping className="text-xl text-gray-500" />
            <span className="absolute top-0 right-0 -translate-x-1/2 bg-red-600 text-white text-sm rounded-full w-5 h-5 flex items-center justify-center">
              {cartItems.length}
            </span>
          </button>
        </div>
      </nav>

      {/* Drawer */}
      <SideDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)}>
        <CartDrawer cartItems={cartItems} />
      </SideDrawer>
    </>
  );
};

export default Navbar;

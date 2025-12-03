import { useState } from "react";
import { ChevronDown, Menu } from "lucide-react";
import { TbWorld } from "react-icons/tb";
import { Link as RouterLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full bg-white font-sans">

      {/* Top Language Bar */}
      <div className="w-full bg-[#526CA9] text-white py-2 text-center text-sm flex justify-center items-center gap-2">
        <span className="text-lg"><TbWorld /></span>
        English
        <ChevronDown size={14} />
      </div>

      {/* Main Nav */}
      <nav className="w-full flex justify-between items-center px-6 lg:px-20 py-4 shadow-sm bg-white sticky top-0 z-20">

        {/* Logo */}
        <div className="flex items-center">
          <div className="bg-[#3B82F6] text-white font-bold px-4 py-2 rounded-md text-lg shadow-sm">
            LC
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10 text-gray-700 font-medium">
          <p className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
            Category <ChevronDown size={16} />
          </p>

          <p className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
            Solutions <ChevronDown size={16} />
          </p>

          <p className="cursor-pointer hover:text-blue-600">Blogs</p>

          <p className="flex items-center gap-1 cursor-pointer hover:text-blue-600">
            Company <ChevronDown size={16} />
          </p>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <RouterLink to="/Register">
            <button className="border border-blue-500 text-blue-600 font-medium px-5 py-2 rounded-lg hover:bg-blue-50 transition">
              Register
            </button>
          </RouterLink>

          <RouterLink to="/Login">
            <button className="border border-blue-500 text-blue-600 font-medium px-5 py-2 rounded-lg hover:bg-blue-50 transition">
              Log In
            </button>
          </RouterLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
        >
          <Menu size={28} />
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white shadow-md px-6 py-4 space-y-3 text-gray-700 font-medium">
          <p className="flex items-center gap-2">
            Category <ChevronDown size={16} />
          </p>

          <p className="flex items-center gap-2">
            Solutions <ChevronDown size={16} />
          </p>

          <p>Blogs</p>

          <p className="flex items-center gap-2">
            Company <ChevronDown size={16} />
          </p>

          <div className="flex gap-3 pt-3">
            <button className="border w-full border-blue-500 text-blue-600 font-medium px-5 py-2 rounded-lg hover:bg-blue-50 transition">
              Register
            </button>

            <button className="border w-full border-blue-500 text-blue-600 font-medium px-5 py-2 rounded-lg hover:bg-blue-50 transition">
              Log In
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState } from "react";
import { ChevronDown, EyeOff } from "lucide-react";
import Navber from "@/component/Navber";

export default function Studentloginpage() {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div>
          <Navber />
    <div className="w-full min-h-screen bg-white flex flex-col items-center pt-6">

      {/* ---------- MAIN LOGIN CARD ---------- */}
      <div className="w-[90%] md:w-[60%] lg:w-[45%] bg-linear-to-b from-[#e8f0fd] to-[#b7d2ff] p-6 md:p-10 rounded-2xl shadow-md mt-10">

        {/* ROLE DROPDOWN */}
        <div className="relative">
          <div
            onClick={() => setShowDropdown(!showDropdown)}
            className="w-full border border-blue-400 rounded-md py-3 px-4 flex justify-between items-center cursor-pointer bg-white"
          >
            <span className="text-gray-600">Student</span>
            <ChevronDown className="text-gray-500" />
          </div>

          {showDropdown && (
            <div className="absolute left-0 right-0 border border-blue-400 rounded-md bg-white mt-1 z-20 shadow">
              <p className="px-4 py-2 hover:bg-blue-100 cursor-pointer">Student</p>
              <p className="px-4 py-2 hover:bg-blue-100 cursor-pointer">Teacher</p>
              <p className="px-4 py-2 hover:bg-blue-100 cursor-pointer">Admin</p>
            </div>
          )}
        </div>

        {/* INPUT FIELDS */}
        <div className="mt-6">
          <label className="block font-semibold text-gray-700 mb-1">
            Student Id/Email Id/Phone no.
          </label>
          <input
            type="text"
            className="w-full border border-blue-400 rounded-md py-3 px-4 outline-none"
          />
        </div>

        <div className="mt-6">
          <label className="block font-semibold text-gray-700 mb-1">
            Password
          </label>
          <div className="relative">
            <input
              type="password"
              className="w-full border border-blue-400 rounded-md py-3 px-4 outline-none"
            />
            <EyeOff className="absolute right-3 top-3 text-gray-500 cursor-pointer" />
          </div>
        </div>

        {/* LOGIN BUTTON */}
        <button className="w-full mt-8 bg-[#2f71f0] text-white py-3 rounded-full font-semibold text-lg shadow-md hover:bg-blue-600 transition">
          Log In
        </button>

        {/* FORGOT PASSWORD */}
        <p className="text-center mt-3 text-blue-700 cursor-pointer">
          Forgot Password ?
        </p>
      </div>
    </div>
    </div>
  );
}

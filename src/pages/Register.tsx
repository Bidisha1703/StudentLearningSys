import { useState } from "react";
import Navber from "@/component/Navber";
import { ChevronDown } from "lucide-react";
import { Link as RouterLink } from "react-router-dom";

export default function Register() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Navber />

      <div className="w-full flex justify-center items-center py-16 px-4 bg-white">
        <div
          className="
            w-full 
            max-w-6xl 
            bg-linear-to-b 
            from-[#E7F0FF] 
            to-[#BFD7FF]
            rounded-2xl 
            shadow-md 
            p-10 
            flex 
            justify-center
          "
        >
          <div className="w-full max-w-4xl">
            {/* Select Box */}
            <div
              onClick={() => setOpen(!open)}
              className="
                border 
                border-blue-400 
                rounded-md 
                bg-white 
                px-4 
                py-4 
                flex 
                items-center 
                justify-between 
                cursor-pointer
              "
            >
              <span className="text-gray-600 text-lg">
                --------Please Select Your Register Type--------
              </span>

              <ChevronDown className="text-gray-600" size={22} />
            </div>

            {/* DROPDOWN PANEL */}
            {open && (
              <div
                className="
                  mt-4 
                  bg-[#2D4470] 
                  text-white 
                  rounded-md 
                  shadow-lg 
                  w-full 
                  p-6
                "
              >
                {/* Heading */}
                <div className="flex justify-between items-center">
                  <p className="text-xl font-semibold">
                    Please Select Your Register Type
                  </p>
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>

                <hr className="my-4 border-gray-500" />

                {/* Option 1 */}
                <div className="flex justify-between items-center py-3 cursor-pointer hover:bg-[#385382] px-2 rounded-md">
                  <p className="text-lg">Administration</p>
                  <div className="w-4 h-4 bg-[#B4B2D4] rounded-full"></div>
                </div>

                <hr className="border-gray-500" />

                {/* Option 2 */}
                <div className="flex justify-between items-center py-3 cursor-pointer hover:bg-[#385382] px-2 rounded-md">
                  <p className="text-lg">Teacher</p>
                  <div className="w-4 h-4 bg-[#B4B2D4] rounded-full"></div>
                </div>

                <hr className="border-gray-500" />

                {/* Option 3 */}
                <RouterLink to="/stregister"><div className="flex justify-between items-center py-3 cursor-pointer hover:bg-[#385382] px-2 rounded-md">
                  <p className="text-lg">Student</p>
                  <div className="w-4 h-4 bg-[#B4B2D4] rounded-full"></div>
                </div></RouterLink>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

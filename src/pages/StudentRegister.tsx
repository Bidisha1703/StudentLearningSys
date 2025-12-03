import Navber from "@/component/Navber";

export default function StudentRegister() {
  return (
    <div>
              <Navber />
    <div className="w-full bg-white flex flex-col items-center py-10 px-4">

      {/* TITLE */}
      <div className="bg-[#4a6ea9] text-white text-xl md:text-2xl font-semibold py-3 px-8 rounded-md shadow">
        Registration For Student
      </div>

      {/* SUB TEXT */}
      <p className="text-gray-600 mt-4 text-center text-sm md:text-base">
        Complete the form below and our team will get you in touch shortly.
      </p>

      {/* FORM CONTAINER */}
      <div className="w-full md:w-[80%] lg:w-[70%] mt-10">

        {/* 3 COLUMN ROW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* First Name */}
          <div>
            <label className="font-semibold text-gray-700">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter your first name.."
              className="w-full border border-blue-400 rounded-md py-3 px-4 mt-1 outline-none"
            />
          </div>

          {/* Middle Name */}
          <div>
            <label className="font-semibold text-gray-700">
              Middle Name
            </label>
            <input
              type="text"
              placeholder="Enter your first name.."
              className="w-full border border-blue-400 rounded-md py-3 px-4 mt-1 outline-none"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="font-semibold text-gray-700">
              Last Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter your first name.."
              className="w-full border border-blue-400 rounded-md py-3 px-4 mt-1 outline-none"
            />
          </div>
        </div>

        {/* 2 COLUMN ROW */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

          {/* Contact Number */}
          <div>
            <label className="font-semibold text-gray-700">
              Contact Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter your number.."
              className="w-full border border-blue-400 rounded-md py-3 px-4 mt-1 outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="font-semibold text-gray-700">
              Email Id <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Enter your Email.."
              className="w-full border border-blue-400 rounded-md py-3 px-4 mt-1 outline-none"
            />
          </div>
        </div>

        {/* 2 COLUMN ROW */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

          {/* Institute Name */}
          <div>
            <label className="font-semibold text-gray-700">
              Institute Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter your Institute Name.."
              className="w-full border border-blue-400 rounded-md py-3 px-4 mt-1 outline-none"
            />
          </div>

          {/* Student ID */}
          <div>
            <label className="font-semibold text-gray-700">
              Student Id <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter your Student Id.."
              className="w-full border border-blue-400 rounded-md py-3 px-4 mt-1 outline-none"
            />
          </div>
        </div>

        {/* CAPTCHA SECTION */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">

          {/* Captcha Image Box */}
          <div className="md:col-span-2 h-20 bg-gray-300 rounded-md"></div>

          {/* Captcha Input */}
          <div>
            <label className="font-semibold text-gray-700">Captcha</label>
            <input
              type="text"
              placeholder="Enter the captcha.."
              className="w-full border border-blue-400 rounded-md py-3 px-4 mt-1 outline-none"
            />
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <div className="flex justify-center mt-10">
          <button className="bg-[#2f71f0] text-white font-semibold text-lg py-3 px-16 rounded-full shadow-md hover:bg-blue-600 transition">
            Submit
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}

import Navber from "@/component/Navber";
import { useState } from "react";
import { X } from "lucide-react";

export default function Home() {
  const [openChat, setOpenChat] = useState(false);

  return (
    <div className="w-full bg-white font-sans">
      <Navber />

      {/* Hero Section */}
      <section className="w-full flex flex-col md:flex-row justify-between items-center px-6 lg:px-20 py-16">
        {/* Left Text */}
        <div className="max-w-xl space-y-4">
          <h1 className="text-4xl md:text-5xl font-semibold text-blue-600">
            Your
          </h1>

          <h2 className="text-5xl md:text-6xl font-bold text-blue-600 leading-tight">
            Learning Campus
          </h2>

          <p className="text-gray-600 text-base md:text-lg leading-relaxed">
            Efficient Administration, Enhanced Learning, Enriched Campus
            Experience and Data-Driven Decision Making.
          </p>

          <button className="bg-blue-600 text-white px-8 py-3 mt-4 rounded-lg text-lg font-medium hover:bg-blue-700 transition">
            Connect With Us
          </button>
        </div>

        {/* Right Image */}
        <div className="mt-10 md:mt-0">
          <img
            src="/hero 1.png"
            alt="elearning"
            className="w-[320px] md:w-[430px] lg:w-[550px] drop-shadow-md"
          />
        </div>
      </section>

      {/* ------------------------------------------------ */}
      {/* Chat Button (Click to Open Chat Box) */}
      {/* ------------------------------------------------ */}
      {!openChat && (
        <div
          onClick={() => setOpenChat(true)}
          className="fixed bottom-5 right-5 bg-blue-600 text-white px-4 py-3 rounded-full shadow-xl flex items-center gap-2 cursor-pointer hover:bg-blue-700 transition"
        >
          <span className="bg-white text-blue-600 text-sm font-bold px-1.5 rounded-full">
            !
          </span>
          <p className="font-medium">Chat With Us</p>
        </div>
      )}

      {/* ------------------------------------------------ */}
      {/* Chat Popup Box */}
      {/* ------------------------------------------------ */}
      {openChat && (
        <div
          className="
          fixed 
          bottom-5 
          right-5 
          w-[320px] 
          md:w-[360px] 
          bg-[#5B8BE8] 
          rounded-xl 
          shadow-2xl 
          p-5 
          text-white 
          animate-slideUp
        "
        >
          {/* Close Button */}
          <button
            onClick={() => setOpenChat(false)}
            className="absolute right-3 top-3 text-white hover:text-gray-200"
          >
            <X size={22} />
          </button>

          {/* Text Content */}
          <h3 className="text-2xl font-semibold flex items-center gap-2 mt-2">
            Hi there 👋
          </h3>

          <p className="mt-3 text-[15px] leading-relaxed">
            Need help? Search our help center for answers or start a conversation:
          </p>

          {/* Input Box */}
          <div className="mt-5 flex items-center bg-white rounded-lg px-3 py-2">
            <input
              type="text"
              placeholder="Type your Doubt..."
              className="w-full outline-none text-gray-700"
            />
            <button className="ml-2 bg-blue-600 hover:bg-blue-700 transition text-white px-3 py-1 rounded-md">
              ➤
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

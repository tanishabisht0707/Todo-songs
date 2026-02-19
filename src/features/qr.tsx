import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

const PaytmScanner = () => {
  return (
   <div className="min-h-screen flex flex-col  
    bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#020617] p-3 ">
         {/* Header */}
    <div className="flex justify-between items-center mb-5">
      <h1 className="text-lg font-semibold text-blue-100">
        Hii 💙
      </h1>
     
    </div>

    {/* Tabs */}
    <div className="flex gap-3 mb-5">
      <NavLink
            className="px-4 py-2 rounded-full text-xs font-medium bg-gray-100 text-gray-500"
            to="/"
          >
            Tasks
          </NavLink>
          <NavLink
            className="px-4 py-2 rounded-full text-xs font-medium bg-gray-100 text-gray-500"
            to="/songs"
          >
            Songs
          </NavLink>
          <NavLink
            className="px-4 py-2 rounded-full text-xs font-medium bg-gray-100 text-gray-500"
            to="/donate"
          >
            Donate
          </NavLink>
    </div>
      {/* Glass Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="w-full h-full
        rounded-[36px] p-5
        bg-white/10 backdrop-blur-xl
        border border-white/10
        shadow-[0_0_70px_rgba(59,130,246,0.35)]"
      >
        {/* Heading */}
        <div className="text-center mb-4">
          <h1 className="text-xl font-semibold text-blue-100">
            Support My Work 💙
          </h1>
          <p className="text-xs text-blue-300/70 mt-1">
            Scan & send love ✨
          </p>
        </div>

        {/* QR Wrapper */}
        <div
          className="relative w-full h-[260px]
          rounded-[28px]
          bg-gradient-to-br from-[#020617] via-[#020617] to-[#1e3a8a]
          flex items-center justify-center
          shadow-inner shadow-blue-900/40 overflow-hidden"
        >
          {/* Glow */}
          <div
            className="absolute inset-0
            bg-gradient-to-r from-blue-400/20 to-cyan-300/20
            blur-2xl"
          />

          {/* QR Image */}
          <img
            src="/scanner.jpeg" // 🔁 put your Paytm QR here
            alt="Paytm QR"
            className="relative z-10 w-[180px] h-[180px]
            rounded-xl shadow-[0_0_30px_#38bdf8]"
          />
        </div>

        {/* Footer Text */}
        <div className="mt-4 text-center space-y-1">
          <p className="text-sm text-blue-200">
            Paytm • UPI • Secure
          </p>
          <p className="text-xs text-blue-300/60">
            Every scan makes me smile 😊
          </p>
        </div>

        {/* Cute Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-5 text-center text-xs text-cyan-300"
        >
          Made with 💙 by Tanisha
        </motion.div>
      </motion.div>
    </div>
  );
};

export default PaytmScanner;

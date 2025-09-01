import React from 'react';
import banner from '../../assets/Banner.jpg'
import { motion } from "framer-motion";
import { FaBookOpen } from 'react-icons/fa6';
import { FcAlarmClock } from 'react-icons/fc';
import { FaCheckCircle } from 'react-icons/fa';
const Banner = () => {
    return (
        <section className="w-11/12 mx-auto min-h-[90vh] flex flex-col md:flex-row items-center justify-between px-6 md:px-16 py-12">
      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="w-1/2 space-y-6 text-center md:text-left"
      >
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
          No More <span className="text-yellow-300">Last-Minute Panic!</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-700">
          Plan smart, track deadlines, and chill like a topper.  
          Because studying doesn’t have to feel like a horror movie 🎓.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-400 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-blue-500"
          >
            Start Planning Now 🚀
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="px-6 py-3 rounded-lg font-semibold border-2 border-teal-400 text-teal-400 hover:bg-teal-400 hover:text-white transition"
          >
            Watch Demo 🎥
          </motion.button>
        </div>
      </motion.div>

      {/* Right Illustration / Fun Icons */}
      {/* <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="mt-10 md:mt-0 flex flex-col items-center space-y-6"
      >
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 3 }}
          className="bg-white p-6 rounded-2xl shadow-lg"
        >
          <FaBookOpen className="w-16 h-16 text-teal-400" />
        </motion.div>

        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ repeat: Infinity, duration: 4 }}
          className="bg-white p-6 rounded-2xl shadow-lg"
        >
          <FcAlarmClock className="w-16 h-16 text-yellow-300" />
        </motion.div>

        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="bg-white p-6 rounded-2xl shadow-lg"
        >
          <FaCheckCircle  className="w-16 h-16 text-rose-400" />
        </motion.div>
      </motion.div> */}
      <motion.div
  initial={{ opacity: 0, x: 50 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8 }}
  className="mt-10 md:mt-0 w-1/2"
>
  <img
    src={banner}
    alt="Relaxed Student"
    className="drop-shadow-lg rounded-2xl"
  />
</motion.div>
    </section>
    );
};

export default Banner;
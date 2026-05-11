"use client";

import { motion } from "framer-motion";

export default function DHAnimation() {
  return (
    <div className="flex items-center justify-between mt-20">
      <div className="bg-blue-500 p-6 rounded-xl">
        Alice
      </div>

      <div className="flex-1 mx-10 relative h-2 bg-gray-700">
        <motion.div
          animate={{ x: [0, 300, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
          className="absolute w-6 h-6 bg-yellow-400 rounded-full -top-2"
        />
      </div>

      <div className="bg-green-500 p-6 rounded-xl">
        Bob
      </div>
    </div>
  );
}
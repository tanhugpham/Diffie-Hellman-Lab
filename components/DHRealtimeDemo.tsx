"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const steps = [
  {
    title: "Bước 1: Công khai p và g",
    description: "Alice và Bob thống nhất p = 23, g = 5.",
    label: "p = 23, g = 5",
    direction: "center",
  },
  {
    title: "Bước 2: Alice tạo public key",
    description: "Alice chọn a = 6 và tính A = 5^6 mod 23 = 8.",
    label: "A = 8",
    direction: "alice-to-bob",
  },
  {
    title: "Bước 3: Bob tạo public key",
    description: "Bob chọn b = 15 và tính B = 5^15 mod 23 = 19.",
    label: "B = 19",
    direction: "bob-to-alice",
  },
  {
    title: "Bước 4: Alice tính shared key",
    description: "Alice nhận B = 19 và tính K = 19^6 mod 23 = 2.",
    label: "K Alice = 2",
    direction: "alice",
  },
  {
    title: "Bước 5: Bob tính shared key",
    description: "Bob nhận A = 8 và tính K = 8^15 mod 23 = 2.",
    label: "K Bob = 2",
    direction: "bob",
  },
  {
    title: "Hoàn tất",
    description: "Alice và Bob có cùng shared key K = 2.",
    label: "Shared Key Match",
    direction: "success",
  },
];

export default function DHRealtimeDemo() {
  const [currentStep, setCurrentStep] = useState(0);

  const step = steps[currentStep];

  function nextStep() {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  }

  function prevStep() {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  }

  function resetStep() {
    setCurrentStep(0);
  }

  return (
    <div className="mt-20 bg-zinc-900 rounded-2xl p-8">
      <h2 className="text-3xl font-bold mb-8">
        Mô phỏng trao đổi khóa Realtime
      </h2>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* LEFT: STEPS */}
        <div className="bg-black rounded-2xl p-6 border border-zinc-800">
          <h3 className="text-2xl font-bold mb-6">
            Các bước trao đổi khóa
          </h3>

          <div className="space-y-4">
            {steps.map((item, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`w-full text-left p-4 rounded-xl border transition ${
                  currentStep === index
                    ? "bg-blue-600/20 border-blue-500"
                    : "bg-zinc-900 border-zinc-800 hover:border-zinc-600"
                }`}
              >
                <div className="font-bold">
                  {item.title}
                </div>

                <div className="text-sm text-zinc-400 mt-1">
                  {item.description}
                </div>
              </button>
            ))}
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={prevStep}
              className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-xl"
            >
              Quay lại
            </button>

            <button
              onClick={nextStep}
              className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-xl"
            >
              Bước tiếp
            </button>

            <button
              onClick={resetStep}
              className="bg-red-600 hover:bg-red-500 px-4 py-2 rounded-xl"
            >
              Reset
            </button>
          </div>
        </div>

        {/* RIGHT: DIAGRAM */}
        <div className="bg-black rounded-2xl p-6 border border-zinc-800 relative overflow-hidden min-h-[520px]">
          <h3 className="text-2xl font-bold mb-10">
            Sơ đồ realtime
          </h3>

          <div className="relative h-[380px]">
            {/* Alice */}
            <div className="absolute left-0 top-28 w-36 bg-blue-600 p-5 rounded-2xl text-center shadow-xl">
              <div className="font-bold text-xl">Alice</div>
              <div className="text-sm mt-2">Private a = 6</div>
              <div className="text-sm">Public A = 8</div>
            </div>

            {/* Bob */}
            <div className="absolute right-0 top-28 w-36 bg-green-600 p-5 rounded-2xl text-center shadow-xl">
              <div className="font-bold text-xl">Bob</div>
              <div className="text-sm mt-2">Private b = 15</div>
              <div className="text-sm">Public B = 19</div>
            </div>

            {/* Public channel line */}
            <div className="absolute left-40 right-40 top-44 h-1 bg-zinc-700 rounded-full" />

            {/* Public p g */}
            {step.direction === "center" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="absolute left-1/2 -translate-x-1/2 top-20 bg-yellow-500 text-black px-5 py-3 rounded-xl font-bold"
              >
                {step.label}
              </motion.div>
            )}

            {/* Alice to Bob */}
            {step.direction === "alice-to-bob" && (
              <motion.div
                initial={{ left: "160px" }}
                animate={{ left: "calc(100% - 260px)" }}
                transition={{ duration: 1.2 }}
                className="absolute top-36 bg-yellow-400 text-black px-4 py-2 rounded-full font-bold"
              >
                {step.label}
              </motion.div>
            )}

            {/* Bob to Alice */}
            {step.direction === "bob-to-alice" && (
              <motion.div
                initial={{ right: "160px" }}
                animate={{ right: "calc(100% - 260px)" }}
                transition={{ duration: 1.2 }}
                className="absolute top-52 bg-pink-400 text-black px-4 py-2 rounded-full font-bold"
              >
                {step.label}
              </motion.div>
            )}

            {/* Alice shared key */}
            {step.direction === "alice" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute left-2 top-72 bg-emerald-500 text-black px-4 py-2 rounded-xl font-bold"
              >
                {step.label}
              </motion.div>
            )}

            {/* Bob shared key */}
            {step.direction === "bob" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute right-2 top-72 bg-emerald-500 text-black px-4 py-2 rounded-xl font-bold"
              >
                {step.label}
              </motion.div>
            )}

            {/* Success */}
            {step.direction === "success" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute left-1/2 -translate-x-1/2 top-72 bg-emerald-600 px-6 py-4 rounded-2xl font-bold text-center"
              >
                {step.label}
                <div className="text-sm mt-1">K = 2</div>
              </motion.div>
            )}
          </div>

          <div className="bg-zinc-900 p-4 rounded-xl border border-zinc-800">
            <div className="text-sm text-zinc-400">Đang hiển thị:</div>
            <div className="font-bold mt-1">{step.title}</div>
            <div className="text-zinc-300 mt-1">{step.description}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
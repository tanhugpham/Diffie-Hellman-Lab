import Navbar from "@/components/Navbar";
import DHAnimation from "@/components/DHAnimation";
import GeneratorFinder from "@/components/GeneratorFinder";
import AlgorithmSteps from "@/components/AlgorithmSteps";
import DHCalculator from "@/components/DHCalculator";
import MessageEncryption from "@/components/MessageEncryption";
import EveAttackDemo from "@/components/EveAttackDemo";
import DHRealtimeDemo from "@/components/DHRealtimeDemo";
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-12">
        <section id="intro" className="min-h-[60vh] flex flex-col justify-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Diffie-Hellman Visual Lab
          </h1>

          <p className="text-lg text-zinc-300 max-w-3xl">
            Website mô phỏng thuật toán trao đổi khóa Diffie-Hellman,
            giúp người dùng hiểu cách Alice và Bob tạo ra shared key
            thông qua kênh công khai.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#animation"
              className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-semibold"
            >
              Xem mô phỏng
            </a>

            <a
              href="#generator"
              className="bg-zinc-800 hover:bg-zinc-700 px-6 py-3 rounded-xl font-semibold"
            >
              Tìm phần tử sinh
            </a>
          </div>
        </section>

        <section id="animation">
          <DHAnimation />
        </section>
        <section id="realtime">
          <DHRealtimeDemo />
        </section>
        <section id="generator">
          <GeneratorFinder />
        </section>

        <section id="steps">
          <AlgorithmSteps />
        </section>

        <section id="calculator">
          <DHCalculator />
        </section>

        <section id="encrypt">
          <MessageEncryption />
        </section>

        <section id="eve">
          <EveAttackDemo />
        </section>
      </div>
    </main>
  );
}
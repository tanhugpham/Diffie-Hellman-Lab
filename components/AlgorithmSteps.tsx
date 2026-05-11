export default function AlgorithmSteps() {
  return (
    <div className="mt-20 bg-zinc-900 rounded-2xl p-8">
      <h2 className="text-3xl font-bold mb-8">
        Quy trình Diffie-Hellman
      </h2>

      <div className="space-y-6">

        <div className="bg-zinc-800 p-5 rounded-xl">
          <h3 className="font-bold text-xl mb-2">
            Bước 1 — Chọn số công khai
          </h3>

          <p className="text-zinc-300">
            Alice và Bob thống nhất số nguyên tố p
            và phần tử sinh g.
          </p>

          <div className="mt-3 text-green-400">
            p = 23, g = 5
          </div>
        </div>

        <div className="bg-zinc-800 p-5 rounded-xl">
          <h3 className="font-bold text-xl mb-2">
            Bước 2 — Chọn khóa bí mật
          </h3>

          <p className="text-zinc-300">
            Alice chọn a, Bob chọn b.
          </p>

          <div className="mt-3 text-yellow-400">
            a = 6, b = 15
          </div>
        </div>

        <div className="bg-zinc-800 p-5 rounded-xl">
          <h3 className="font-bold text-xl mb-2">
            Bước 3 — Tạo public key
          </h3>

          <div className="space-y-2">
            <div>A = g^a mod p</div>
            <div>B = g^b mod p</div>
          </div>
        </div>

        <div className="bg-zinc-800 p-5 rounded-xl">
          <h3 className="font-bold text-xl mb-2">
            Bước 4 — Tạo shared key
          </h3>

          <div className="space-y-2">
            <div>K = B^a mod p</div>
            <div>K = A^b mod p</div>
          </div>
        </div>

      </div>
    </div>
  );
}
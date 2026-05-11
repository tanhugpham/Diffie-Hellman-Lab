"use client";

import { useState } from "react";

function modPow(base: number, exp: number, mod: number) {
  let result = 1;
  base = base % mod;

  while (exp > 0) {
    if (exp % 2 === 1) {
      result = (result * base) % mod;
    }

    exp = Math.floor(exp / 2);
    base = (base * base) % mod;
  }

  return result;
}

function bruteForcePrivateKey(
  g: number,
  publicKey: number,
  p: number
) {
  for (let x = 1; x < p; x++) {
    if (modPow(g, x, p) === publicKey) {
      return x;
    }
  }

  return null;
}

export default function EveAttackDemo() {
  const [p, setP] = useState(23);
  const [g, setG] = useState(5);
  const [alicePrivate, setAlicePrivate] = useState(6);
  const [bobPrivate, setBobPrivate] = useState(15);

  const alicePublic = modPow(g, alicePrivate, p);
  const bobPublic = modPow(g, bobPrivate, p);
  const sharedKey = modPow(bobPublic, alicePrivate, p);

  const eveFoundAlicePrivate = bruteForcePrivateKey(g, alicePublic, p);
  const eveFoundBobPrivate = bruteForcePrivateKey(g, bobPublic, p);

  const eveSharedKey =
    eveFoundAlicePrivate !== null
      ? modPow(bobPublic, eveFoundAlicePrivate, p)
      : null;

  return (
    <div className="mt-20 bg-zinc-900 rounded-2xl p-8">
      <h2 className="text-3xl font-bold mb-4">
        Eve nghe lén và thử tấn công
      </h2>

      <p className="text-zinc-300 mb-8">
        Eve có thể nhìn thấy p, g, A và B vì đây là thông tin công khai.
        Tuy nhiên Eve không biết private key a và b.
      </p>

      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <input
          type="number"
          value={p}
          onChange={(e) => setP(Number(e.target.value))}
          className="bg-black border border-zinc-700 p-3 rounded-xl"
          placeholder="p"
        />

        <input
          type="number"
          value={g}
          onChange={(e) => setG(Number(e.target.value))}
          className="bg-black border border-zinc-700 p-3 rounded-xl"
          placeholder="g"
        />

        <input
          type="number"
          value={alicePrivate}
          onChange={(e) => setAlicePrivate(Number(e.target.value))}
          className="bg-black border border-zinc-700 p-3 rounded-xl"
          placeholder="Alice private"
        />

        <input
          type="number"
          value={bobPrivate}
          onChange={(e) => setBobPrivate(Number(e.target.value))}
          className="bg-black border border-zinc-700 p-3 rounded-xl"
          placeholder="Bob private"
        />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-black p-5 rounded-xl border border-blue-500/30">
          <h3 className="text-xl font-bold text-blue-400 mb-4">
            Alice
          </h3>

          <p>Private key a = {alicePrivate}</p>
          <p>Public key A = {alicePublic}</p>
        </div>

        <div className="bg-black p-5 rounded-xl border border-green-500/30">
          <h3 className="text-xl font-bold text-green-400 mb-4">
            Bob
          </h3>

          <p>Private key b = {bobPrivate}</p>
          <p>Public key B = {bobPublic}</p>
        </div>

        <div className="bg-black p-5 rounded-xl border border-red-500/30">
          <h3 className="text-xl font-bold text-red-400 mb-4">
            Eve
          </h3>

          <p>Eve biết p = {p}</p>
          <p>Eve biết g = {g}</p>
          <p>Eve thấy A = {alicePublic}</p>
          <p>Eve thấy B = {bobPublic}</p>
        </div>
      </div>

      <div className="mt-8 bg-red-950/40 border border-red-500/40 p-5 rounded-xl">
        <h3 className="text-xl font-bold text-red-400 mb-4">
          Eve thử brute force
        </h3>

        <div className="space-y-2">
          <p>
            Eve tìm a bằng cách thử:
            {" "}
            g^x mod p = A
          </p>

          <p className="text-yellow-400">
            Kết quả: x = {eveFoundAlicePrivate}
          </p>

          <p>
            Eve tìm b bằng cách thử:
            {" "}
            g^x mod p = B
          </p>

          <p className="text-yellow-400">
            Kết quả: x = {eveFoundBobPrivate}
          </p>
        </div>
      </div>

      <div className="mt-8 bg-zinc-800 p-5 rounded-xl">
        <h3 className="text-xl font-bold mb-4">
          So sánh kết quả
        </h3>

        <p className="text-emerald-400">
          Shared key thật của Alice và Bob: K = {sharedKey}
        </p>

        <p className="text-red-400">
          Shared key Eve tìm được: K = {eveSharedKey}
        </p>
      </div>

      <div className="mt-8 bg-yellow-600/20 border border-yellow-500 p-5 rounded-xl">
        <h3 className="font-bold text-yellow-400 mb-2">
          Kết luận
        </h3>

        <p>
          Với số p nhỏ, Eve có thể brute force để tìm private key.
          Trong thực tế, Diffie-Hellman dùng số nguyên tố rất lớn nên việc thử từng giá trị gần như không khả thi.
        </p>
      </div>
    </div>
  );
}
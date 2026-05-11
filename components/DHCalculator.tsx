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

export default function DHCalculator() {
  const [p, setP] = useState(23);
  const [g, setG] = useState(5);
  const [alicePrivate, setAlicePrivate] = useState(6);
  const [bobPrivate, setBobPrivate] = useState(15);

  const alicePublic = modPow(g, alicePrivate, p);
  const bobPublic = modPow(g, bobPrivate, p);

  const aliceShared = modPow(bobPublic, alicePrivate, p);
  const bobShared = modPow(alicePublic, bobPrivate, p);

  return (
    <div className="mt-20 bg-zinc-900 rounded-2xl p-8">
      <h2 className="text-3xl font-bold mb-6">
        Mô phỏng tính khóa Diffie-Hellman
      </h2>

      <div className="grid md:grid-cols-4 gap-4">
        <div>
          <label className="text-sm text-zinc-400">Số nguyên tố p</label>
          <input
            type="number"
            value={p}
            onChange={(e) => setP(Number(e.target.value))}
            className="mt-2 w-full bg-black border border-zinc-700 p-3 rounded-xl"
          />
        </div>

        <div>
          <label className="text-sm text-zinc-400">Phần tử sinh g</label>
          <input
            type="number"
            value={g}
            onChange={(e) => setG(Number(e.target.value))}
            className="mt-2 w-full bg-black border border-zinc-700 p-3 rounded-xl"
          />
        </div>

        <div>
          <label className="text-sm text-zinc-400">Alice private key a</label>
          <input
            type="number"
            value={alicePrivate}
            onChange={(e) => setAlicePrivate(Number(e.target.value))}
            className="mt-2 w-full bg-black border border-zinc-700 p-3 rounded-xl"
          />
        </div>

        <div>
          <label className="text-sm text-zinc-400">Bob private key b</label>
          <input
            type="number"
            value={bobPrivate}
            onChange={(e) => setBobPrivate(Number(e.target.value))}
            className="mt-2 w-full bg-black border border-zinc-700 p-3 rounded-xl"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="bg-black p-5 rounded-xl border border-blue-500/30">
          <h3 className="text-xl font-bold text-blue-400 mb-4">Alice</h3>

          <p>Private key: a = {alicePrivate}</p>
          <p>Public key: A = {g}^{alicePrivate} mod {p} = {alicePublic}</p>
          <p className="mt-3 text-green-400">
            Shared key: K = {bobPublic}^{alicePrivate} mod {p} = {aliceShared}
          </p>
        </div>

        <div className="bg-black p-5 rounded-xl border border-green-500/30">
          <h3 className="text-xl font-bold text-green-400 mb-4">Bob</h3>

          <p>Private key: b = {bobPrivate}</p>
          <p>Public key: B = {g}^{bobPrivate} mod {p} = {bobPublic}</p>
          <p className="mt-3 text-green-400">
            Shared key: K = {alicePublic}^{bobPrivate} mod {p} = {bobShared}
          </p>
        </div>
      </div>

      <div className="mt-8 text-center">
        {aliceShared === bobShared ? (
          <div className="bg-emerald-600 p-4 rounded-xl font-bold">
            Thành công: Alice và Bob có cùng shared key K = {aliceShared}
          </div>
        ) : (
          <div className="bg-red-600 p-4 rounded-xl font-bold">
            Lỗi: Shared key không khớp
          </div>
        )}
      </div>
    </div>
  );
}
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

function gcd(a: number, b: number): number {
  while (b !== 0) {
    const temp = b;
    b = a % b;
    a = temp;
  }

  return a;
}

function findPrimeFactors(n: number) {
  const factors = new Set<number>();

  while (n % 2 === 0) {
    factors.add(2);
    n = n / 2;
  }

  for (let i = 3; i * i <= n; i += 2) {
    while (n % i === 0) {
      factors.add(i);
      n = n / i;
    }
  }

  if (n > 2) {
    factors.add(n);
  }

  return [...factors];
}

function isGenerator(g: number, p: number) {
  if (g <= 1 || g >= p) return false;

  const phi = p - 1;

  const factors = findPrimeFactors(phi);

  for (const factor of factors) {
    if (modPow(g, phi / factor, p) === 1) {
      return false;
    }
  }

  return true;
}

export default function GeneratorFinder() {
  const [prime, setPrime] = useState(23);

  const [generators, setGenerators] = useState<number[]>([]);

  const findGenerators = () => {
    const result: number[] = [];

    for (let g = 2; g < prime; g++) {
      if (gcd(g, prime) === 1 && isGenerator(g, prime)) {
        result.push(g);
      }
    }

    setGenerators(result);
  };

  return (
    <div className="mt-20 bg-zinc-900 p-8 rounded-2xl">
      <h2 className="text-3xl font-bold mb-6">
        Tìm phần tử sinh
      </h2>

      <div className="flex gap-4">
        <input
          type="number"
          value={prime}
          onChange={(e) => setPrime(Number(e.target.value))}
          className="bg-black border border-zinc-700 p-3 rounded-xl w-40"
        />

        <button
          onClick={findGenerators}
          className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl"
        >
          Tìm Generator
        </button>
      </div>

      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">
          Kết quả:
        </h3>

        <div className="flex flex-wrap gap-3">
          {generators.map((g) => (
            <div
              key={g}
              className="bg-green-600 px-4 py-2 rounded-xl"
            >
              g = {g}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
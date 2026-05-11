"use client";

import { useState } from "react";

function caesarEncrypt(text: string, key: number) {
  return text
    .split("")
    .map((char) => {
      const code = char.charCodeAt(0);

      if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 + key) % 26) + 65);
      }

      if (code >= 97 && code <= 122) {
        return String.fromCharCode(((code - 97 + key) % 26) + 97);
      }

      return char;
    })
    .join("");
}

function caesarDecrypt(text: string, key: number) {
  return text
    .split("")
    .map((char) => {
      const code = char.charCodeAt(0);

      if (code >= 65 && code <= 90) {
        return String.fromCharCode(((code - 65 - key + 26) % 26) + 65);
      }

      if (code >= 97 && code <= 122) {
        return String.fromCharCode(((code - 97 - key + 26) % 26) + 97);
      }

      return char;
    })
    .join("");
}

export default function MessageEncryption() {
  const [sharedKey, setSharedKey] = useState(2);
  const [message, setMessage] = useState("Hello Bob");

  const normalizedKey = sharedKey % 26;
  const encrypted = caesarEncrypt(message, normalizedKey);
  const decrypted = caesarDecrypt(encrypted, normalizedKey);

  return (
    <div className="mt-20 bg-zinc-900 rounded-2xl p-8">
      <h2 className="text-3xl font-bold mb-4">
        Mã hóa tin nhắn bằng Shared Key
      </h2>

      <p className="text-zinc-300 mb-8">
        Sau khi Alice và Bob tạo được shared key, khóa này có thể được dùng
        để mã hóa tin nhắn. Ở demo này ta dùng Caesar Cipher đơn giản để dễ hiểu.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-black p-5 rounded-xl border border-blue-500/30">
          <h3 className="text-xl font-bold text-blue-400 mb-4">
            Alice gửi tin nhắn
          </h3>

          <label className="text-sm text-zinc-400">Shared key K</label>
          <input
            type="number"
            value={sharedKey}
            onChange={(e) => setSharedKey(Number(e.target.value))}
            className="mt-2 mb-4 w-full bg-zinc-950 border border-zinc-700 p-3 rounded-xl"
          />

          <label className="text-sm text-zinc-400">Plaintext</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-2 w-full bg-zinc-950 border border-zinc-700 p-3 rounded-xl min-h-32"
          />
        </div>

        <div className="bg-black p-5 rounded-xl border border-green-500/30">
          <h3 className="text-xl font-bold text-green-400 mb-4">
            Quá trình mã hóa
          </h3>

          <div className="space-y-4">
            <div className="bg-zinc-900 p-4 rounded-xl">
              <div className="text-zinc-400 text-sm">Plaintext</div>
              <div className="mt-1 text-white break-words">{message}</div>
            </div>

            <div className="bg-zinc-900 p-4 rounded-xl">
              <div className="text-zinc-400 text-sm">
                Ciphertext gửi qua mạng
              </div>
              <div className="mt-1 text-yellow-400 break-words">
                {encrypted}
              </div>
            </div>

            <div className="bg-zinc-900 p-4 rounded-xl">
              <div className="text-zinc-400 text-sm">
                Bob giải mã bằng cùng shared key
              </div>
              <div className="mt-1 text-emerald-400 break-words">
                {decrypted}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-emerald-600/20 border border-emerald-500 p-5 rounded-xl">
        <h3 className="font-bold text-emerald-400 mb-2">
          Kết luận
        </h3>

        <p>
          Diffie-Hellman không trực tiếp mã hóa tin nhắn. Nó tạo ra shared key K.
          Sau đó K được dùng cho thuật toán mã hóa khác.
        </p>
      </div>
    </div>
  );
}
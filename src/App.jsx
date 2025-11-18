import { useState } from "react";

export default function App() {
  const [prefix, setPrefix] = useState(24);

  const calculateMask = (p) => {
    const mask = [];
    let bits = p;
    for (let i = 0; i < 4; i++) {
      const value = Math.min(bits, 8);
      mask.push(256 - Math.pow(2, 8 - value));
      bits -= value;
    }
    return mask.join(".");
  };

  const calculateHosts = (p) => {
    const h = Math.pow(2, 32 - p);
    return h > 2 ? h - 2 : h;
  };

  const mask = calculateMask(prefix);
  const hosts = calculateHosts(prefix);

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex flex-col items-center p-6 text-gray-200">
      <div className="bg-[#1f2937] shadow-2xl rounded-2xl p-8 w-full max-w-2xl border border-gray-700">
        <h1 className="text-3xl font-bold mb-8 text-center text-gray-100">
          Calculadora de prefijos
        </h1>

        <label className="font-semibold text-lg">
          Prefijo seleccionado: /{prefix}
        </label>
        <input
          type="range"
          min="8"
          max="32"
          value={prefix}
          onChange={(e) => setPrefix(Number(e.target.value))}
          className="w-full my-4 accent-red-600"
        />

        <div className="grid grid-cols-1 gap-4 mt-6">
          <div className="p-4 bg-[#374151] rounded-xl shadow border border-gray-600">
            <p className="text-lg font-semibold text-gray-200">Máscara de subred:</p>
            <p className="text-xl font-mono mt-1 text-gray-100">{mask}</p>
          </div>

          <div className="p-4 bg-[#374151] rounded-xl shadow border border-gray-600">
            <p className="text-lg font-semibold text-gray-200">Hosts disponibles:</p>
            <p className="text-xl font-mono mt-1 text-gray-100">{hosts.toLocaleString()}</p>
          </div>

          <div className="p-4 bg-[#374151] rounded-xl shadow border border-gray-600 overflow-auto">
            <p className="text-lg font-semibold text-gray-200">Binario:</p>
            <p className="font-mono mt-1 text-sm text-gray-100 break-all">
              {Array(prefix).fill("1").join("") +
                Array(32 - prefix).fill("0").join("")}
            </p>
            

          </div>
        </div>
      </div>
      <p className="mt-6 text-gray-500 text-sm opacity-60">
                © Santiago Andrés Gómez — 2025
            </p>
    </div>
  );
}

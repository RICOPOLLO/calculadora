"use client";
import { useState, useEffect } from "react";
import * as tf from "@tensorflow/tfjs";

export default function Calculadora() {
  const [modeloActual, setModeloActual] = useState(null);
  const [operacion, setOperacion] = useState("suma");
  const [valA, setValA] = useState("");
  const [valB, setValB] = useState("");
  const [resultado, setResultado] = useState(null);

  // Cargar modelo según operación
  useEffect(() => {
    async function cambiarModelo() {
      setModeloActual(null);
      setResultado(null);

      const path =
        operacion === "suma"
          ? "/modelo_suma/model.json"
          : "/modelo_resta/model.json";

      try {
        const m = await tf.loadLayersModel(path);
        setModeloActual(m);
      } catch (err) {
        console.error("Error cargando modelo:", err);
      }
    }

    cambiarModelo();
  }, [operacion]);

  const calcular = async () => {
    if (!modeloActual || valA === "" || valB === "") return;

    const input = tf.tensor2d([[parseFloat(valA), parseFloat(valB)]]);
    const prediccion = modeloActual.predict(input);
    const data = await prediccion.data();

    setResultado(data[0].toFixed(2));

    input.dispose();
    prediccion.dispose();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center p-6">
      <div className="w-full max-w-lg backdrop-blur-xl bg-gray-800/40 border border-gray-700 shadow-2xl rounded-2xl p-8">
        
        {/* Título */}
        <h1 className="text-3xl font-bold text-center text-white mb-6 drop-shadow-lg">
          ⚡ Calculadora Neuronal
        </h1>

        {/* Selector */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setOperacion("suma")}
            className={`px-5 py-2 rounded-xl transition-all duration-200 font-semibold ${
              operacion === "suma"
                ? "bg-blue-600 text-white shadow-lg shadow-blue-500/40 scale-105"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            Suma (+)
          </button>

          <button
            onClick={() => setOperacion("resta")}
            className={`px-5 py-2 rounded-xl transition-all duration-200 font-semibold ${
              operacion === "resta"
                ? "bg-red-600 text-white shadow-lg shadow-red-500/40 scale-105"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            Resta (-)
          </button>
        </div>

        {/* Inputs */}
        <div className="mb-5">
          <label className="block text-gray-300 font-semibold mb-1">
            Número A
          </label>
          <input
            type="number"
            value={valA}
            onChange={(e) => setValA(e.target.value)}
            className="w-full p-3 rounded-xl bg-gray-900 text-white border border-gray-700 focus:border-blue-500 outline-none transition-all"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-300 font-semibold mb-1">
            Número B
          </label>
          <input
            type="number"
            value={valB}
            onChange={(e) => setValB(e.target.value)}
            className="w-full p-3 rounded-xl bg-gray-900 text-white border border-gray-700 focus:border-red-500 outline-none transition-all"
          />
        </div>

        {/* Botón calcular */}
        <button
          onClick={calcular}
          disabled={!modeloActual}
          className={`w-full py-3 rounded-xl font-bold text-lg transition-all ${
            modeloActual
              ? "bg-green-600 hover:bg-green-500 text-white shadow-md hover:shadow-green-400/40"
              : "bg-gray-600 text-gray-300 cursor-not-allowed"
          }`}
        >
          {modeloActual ? "Calcular con IA" : "Cargando Modelo..."}
        </button>

        {/* Resultado */}
        {resultado && (
          <div className="mt-8 p-6 rounded-xl bg-gray-900 border border-gray-700 shadow-lg text-center">
            <h2 className="text-xl font-semibold text-gray-300">
              Resultado Predicho:
            </h2>
            <p className="text-4xl font-bold text-green-400 mt-3 drop-shadow-lg">
              {resultado}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

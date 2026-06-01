"use client";

import { useEffect, useState } from "react";

export default function DevicesPage() {
  const [data, setData] = useState<any>({
    temperatura: 0,
    pressao: 0,
    umidade: 0,
    sensor_presenca: false,
    trava_seguranca: false
  });

  async function atualizarSensor() {
    const novoPayload = {
      temperatura: (Math.random() * 100).toFixed(2),
      pressao: Math.random().toFixed(2),
      umidade: (Math.random() * 100).toFixed(2),
      sensor_presenca: Math.random() > 0.5,
      trava_seguranca: Math.random() > 0.5
    };

    setData(novoPayload); // exibido na interface

    await fetch("http://localhost:8080/sensor/1", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novoPayload)
    });
  }

  useEffect(() => {
    atualizarSensor();
    const intervalo = setInterval(atualizarSensor, 3000);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="p-6 bg-[#111] min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6">Dispositivos Monitorados</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700 shadow-lg">
          <h2 className="text-xl font-semibold mb-3">🌡️ Temperatura</h2>
          <p className="text-4xl font-bold text-red-400">{data.temperatura}°C</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700 shadow-lg">
          <h2 className="text-xl font-semibold mb-3">📡 Pressão</h2>
          <p className="text-4xl font-bold text-blue-400">{data.pressao} Pa</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700 shadow-lg">
          <h2 className="text-xl font-semibold mb-3">💧 Umidade</h2>
          <p className="text-4xl font-bold text-green-400">{data.umidade}%</p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700 shadow-lg">
          <h2 className="text-xl font-semibold mb-3">👤 Sensor de Presença</h2>
          <p className={`text-3xl font-bold ${data.sensor_presenca ? "text-green-400" : "text-red-400"}`}>
            {data.sensor_presenca ? "Detectado" : "Nenhum"}
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-700 shadow-lg">
          <h2 className="text-xl font-semibold mb-3">🔒 Trava de Segurança</h2>
          <p className={`text-3xl font-bold ${data.trava_seguranca ? "text-green-400" : "text-red-400"}`}>
            {data.trava_seguranca ? "Ativada" : "Desativada"}
          </p>
        </div>

      </div>

      <div className="mt-10 bg-zinc-800 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Payload enviado ao Node-RED:</h3>
        <pre className="bg-black p-4 rounded-lg overflow-x-auto text-sm text-gray-300">
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    </div>
  );
}
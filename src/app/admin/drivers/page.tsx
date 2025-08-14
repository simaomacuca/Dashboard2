"use client";

import { User } from "lucide-react";

const motoristas = [
  { nome: "Camilo", corridas: 120, avaliacao: 4.8 },
  { nome: "Massamba", corridas: 98, avaliacao: 4.6 },
  { nome: "David", corridas: 87, avaliacao: 4.4 },
  { nome: "Simão", corridas: 134, avaliacao: 4.9 },
  { nome: "Antônio", corridas: 102, avaliacao: 4.7 },
];

export default function MotoristasPage() {
  return (
    <main className="p-8 bg-gradient-to-br from-blue-50 to-white min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Painel de Motoristas
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {motoristas.map((m, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition duration-300"
          >
            <div className="flex items-center mb-4">
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                <User className="text-blue-600 w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-700">
                  {m.nome}
                </h2>
                <p className="text-sm text-gray-500">Motorista ativo</p>
              </div>
            </div>
            <div className="text-gray-600 text-sm">
              <p className="mb-1">
                <span className="font-medium">Corridas:</span> {m.corridas}
              </p>
              <p>
                <span className="font-medium">Avaliação:</span>{" "}
                <span className="text-yellow-500 font-bold">
                  {m.avaliacao} ⭐
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

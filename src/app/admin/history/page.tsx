"use client";

import { Activity, Clock, UserCircle } from "lucide-react";

const historico = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  acao: "Corrida finalizada",
  usuario: ["Edson", "Bruno", "Rogério", "Francisco"][i % 4],
  data: new Date(Date.now() - i * 3600000).toLocaleString(),
}));

export default function HistoricoPage() {
  return (
    <main className="p-8 bg-gradient-to-br from-yellow-50 to-white min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Histórico de Ações
      </h1>

      <div className="relative border-l-2 border-yellow-300 ml-4 space-y-6">
        {historico.map((item) => (
          <div key={item.id} className="relative pl-8">
            {/* Ponto da linha do tempo */}
            <div className="absolute top-2 left-[-10px] w-4 h-4 bg-yellow-400 border-2 border-white rounded-full shadow-md" />

            <div className="bg-white rounded-xl shadow p-5 hover:shadow-lg transition">
              <div className="flex items-center gap-2 text-yellow-600 mb-2">
                <Activity className="w-5 h-5" />
                <span className="font-medium">{item.acao}</span>
              </div>

              <div className="flex items-center gap-2 text-gray-600 text-sm mb-1">
                <UserCircle className="w-4 h-4 text-blue-500" />
                <span>{item.usuario}</span>
              </div>

              <div className="flex items-center gap-2 text-gray-500 text-xs">
                <Clock className="w-4 h-4" />
                <span>{item.data}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

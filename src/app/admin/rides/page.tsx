"use client";

import { useEffect, useState } from "react";
import { Calendar, Coins, User, Check, X, Clock } from "lucide-react";

const corridasFalsas = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  data: new Date(Date.now() - i * 86400000).toLocaleDateString(),
  motorista: ["Camilo", "Massamba", "Rogério", "Simão", "David"][i % 5],
  valor: (Math.random() * 5000 + 1000).toFixed(2),
  status: ["Concluída", "Cancelada", "Pendente"][i % 3],
}));

export default function CorridasPage() {
  const [corridas, setCorridas] = useState(corridasFalsas);

  useEffect(() => {
    const interval = setInterval(() => {
      setCorridas((prev) =>
        prev.map((c) => ({
          ...c,
          valor: (Math.random() * 5000 + 1000).toFixed(2),
        }))
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Concluída":
        return <Check className="text-green-600" />;
      case "Cancelada":
        return <X className="text-red-600" />;
      case "Pendente":
        return <Clock className="text-yellow-500" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Concluída":
        return "text-green-700 bg-green-100";
      case "Cancelada":
        return "text-red-700 bg-red-100";
      case "Pendente":
        return "text-yellow-700 bg-yellow-100";
      default:
        return "text-gray-700 bg-gray-100";
    }
  };

  return (
    <main className="p-8 bg-gradient-to-br from-purple-50 to-white min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Corridas Recentes
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {corridas.map((corrida) => (
          <div
            key={corrida.id}
            className="bg-white rounded-2xl shadow-md p-5 hover:shadow-lg transition duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Calendar className="text-purple-500" />
                <span className="text-gray-600 text-sm">{corrida.data}</span>
              </div>
              <div
                className={`flex items-center gap-1 px-2 py-1 text-xs rounded-full ${getStatusColor(
                  corrida.status
                )}`}
              >
                {getStatusIcon(corrida.status)}
                <span>{corrida.status}</span>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <User className="text-purple-600" />
              </div>
              <p className="text-gray-800 font-medium">{corrida.motorista}</p>
            </div>

            <div className="flex items-center space-x-2">
              <Coins className="text-green-500" />
              <p className="text-lg font-semibold text-green-600">
                {Number(corrida.valor).toLocaleString("pt-AO")} KZ
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

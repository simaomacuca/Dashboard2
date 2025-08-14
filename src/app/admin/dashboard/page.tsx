"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  Menu,
  FileText,
  Download,
  PlusCircle,
  LogOut,
  Users,
  Car,
  Clock,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

/* =============================
   Helpers: gerar dados de demo
   ============================= */
function formatDateLabel(d: Date) {
  return `${d.getDate().toString().padStart(2, "0")}/${(d.getMonth() + 1)
    .toString()
    .padStart(2, "0")}`;
}

function generateDailyData(days = 365) {
  const arr = [];
  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const dt = new Date(today);
    dt.setDate(today.getDate() - i);
    const rides = Math.max(
      5,
      Math.round(
        50 +
          Math.sin((i / 7) * Math.PI * 2) * 15 +
          Math.random() * 25 -
          Math.random() * 10
      )
    ); // padrão semanal + ruído
    const earnings = Math.round(rides * (8 + Math.random() * 10)); // valor médio
    arr.push({
      dateISO: dt.toISOString().slice(0, 10),
      label: formatDateLabel(dt),
      rides,
      earnings,
      driversActive: Math.max(
        5,
        Math.round(rides * (0.25 + Math.random() * 0.5))
      ),
    });
  }
  return arr;
}

function sampleRecentTrips(count = 8) {
  const drivers = [
    "Camilo",
    "David",
    "Simão",
    "Antônio",
    "Francisco",
    "Thiago",
    "Massamba",
    "Horácio",
    "Rogério",
    "Edson",
  ];
  const users = [
    "Bruno",
    "André",
    "Nelson",
    "Carlos",
    "Pedro",
    "Lucas",
    "Fernando",
    "Mateus",
    "Joaquim",
    "João",
  ];
  return Array.from({ length: count }).map(() => {
    const status = Math.random() > 0.12 ? "Concluída" : "Cancelada";
    const value = (Math.random() * 25 + 2).toFixed(2);
    return {
      driver: drivers[Math.floor(Math.random() * drivers.length)],
      user: users[Math.floor(Math.random() * users.length)],
      status,
      value: parseFloat(value),
      date: new Date(Date.now() - Math.random() * 1000 * 60 * 60 * 24 * 7), // últimos 7 dias
    };
  });
}

/* =============================
   CSV export helper
   ============================= */
function downloadCSV(filename: string, rows: any[]) {
  if (!rows || rows.length === 0) return;
  const keys = Object.keys(rows[0]);
  const csv = [
    keys.join(","),
    ...rows.map((r) =>
      keys.map((k) => `"${String(r[k]).replace(/"/g, '""')}"`).join(",")
    ),
  ].join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

/* =============================
   Componente principal
   ============================= */
export default function AdvancedDashboard() {
  const fullData = useMemo(() => generateDailyData(365), []);
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "1y">("7d");
  const [recentTrips, setRecentTrips] = useState(sampleRecentTrips(8));
  const [live, setLive] = useState(true);

  // atualiza dados de trip recentes a cada 6s se live=true (simulação)
  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => {
      setRecentTrips(sampleRecentTrips(8));
    }, 6000);
    return () => clearInterval(id);
  }, [live]);

  // filtrar dados de acordo com o timeRange
  const filtered = useMemo(() => {
    const today = new Date(fullData[fullData.length - 1].dateISO);
    let days = 7;
    if (timeRange === "30d") days = 30;
    if (timeRange === "1y") days = 365;
    const slice = fullData.slice(Math.max(0, fullData.length - days));
    // map para Recharts (mantém label e métricas)
    return slice.map((s) => ({
      date: s.dateISO,
      label: s.label,
      rides: s.rides,
      earnings: s.earnings,
    }));
  }, [fullData, timeRange]);

  // KPIs
  const totals = useMemo(() => {
    const totalRides = filtered.reduce((acc, cur) => acc + cur.rides, 0);
    const totalEarnings = filtered.reduce((acc, cur) => acc + cur.earnings, 0);
    const avgPerRide = totalRides ? Math.round(totalEarnings / totalRides) : 0;
    return { totalRides, totalEarnings, avgPerRide };
  }, [filtered]);

  // calculo simples de delta (comparando metade final com metade anterior) — só para visual
  const delta = useMemo(() => {
    const len = filtered.length;
    if (len < 2) return { ridesDelta: 0, percent: 0 };
    const half = Math.floor(len / 2);
    const prev = filtered.slice(0, half).reduce((a, b) => a + b.rides, 0);
    const cur = filtered.slice(half).reduce((a, b) => a + b.rides, 0);
    const percent = prev === 0 ? 0 : Math.round(((cur - prev) / prev) * 100);
    return { ridesDelta: cur - prev, percent };
  }, [filtered]);

  /* =============================
     Layout / UI
     ============================= */
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white text-slate-900">
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-12 gap-6">
        {/* SIDEBAR */}
        <aside className="col-span-12 lg:col-span-2 bg-white/60 backdrop-blur rounded-2xl p-4 shadow">
          <div className="flex items-center gap-3 mb-6">
            <div className="rounded-full bg-indigo-600 w-10 h-10 flex items-center justify-center text-white">
              <Menu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold">Ceedwork</h3>
              <p className="text-xs text-muted-foreground">Admin Dashboard</p>
            </div>
          </div>

          <nav className="space-y-2">
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50">
              <Car className="w-4 h-4" /> Painel
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50">
              <Users className="w-4 h-4" /> Motoristas
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50">
              <FileText className="w-4 h-4" /> Relatórios
            </button>
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-50">
              <Clock className="w-4 h-4" /> Histórico
            </button>
            <Separator />
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50">
              <LogOut className="w-4 h-4" /> Sair
            </button>
          </nav>
        </aside>

        {/* MAIN */}
        <main className="col-span-12 lg:col-span-10 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">
                Painel de Transporte — Ceedwork
              </h1>
              <p className="text-sm text-muted-foreground">
                Visão geral operacional
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Select
                value={timeRange}
                onValueChange={(v) => setTimeRange(v as any)}
              >
                <SelectTrigger className="w-[160px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d">Últimos 7 dias</SelectItem>
                  <SelectItem value="30d">Últimos 30 dias</SelectItem>
                  <SelectItem value="1y">Último ano</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={() =>
                  downloadCSV(`trips_${timeRange}.csv`, recentTrips)
                }
                className="flex items-center gap-2"
              >
                <Download className="w-4 h-4" /> Exportar CSV
              </Button>

              <Button
                onClick={() => setLive((s) => !s)}
                className="flex items-center gap-2"
              >
                {live ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <PlusCircle className="w-4 h-4" />
                )}
                {live ? "Live" : "Pausar"}
              </Button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-sm">Corridas</CardTitle>
                  <CardDescription className="text-xs">
                    No período
                  </CardDescription>
                </div>
                <div className="rounded-full bg-indigo-600 p-2 text-white">
                  <Car className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="text-2xl font-bold">
                      {totals.totalRides}
                    </div>
                    <div className="text-xs text-muted-foreground">Total</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium flex items-center gap-1">
                      {delta.percent >= 0 ? (
                        <ArrowUpRight className="w-4 h-4 text-green-600" />
                      ) : (
                        <ArrowDownRight className="w-4 h-4 text-red-600" />
                      )}
                      <span
                        className={
                          delta.percent >= 0 ? "text-green-600" : "text-red-600"
                        }
                      >
                        {Math.abs(delta.percent)}%
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      vs período anterior
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-sm">Ganhos</CardTitle>
                  <CardDescription className="text-xs">
                    Estimativa no período
                  </CardDescription>
                </div>
                <div className="rounded-full bg-emerald-500 p-2 text-white">
                  <Download className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {totals.totalEarnings.toLocaleString()} Kz
                </div>
                <div className="text-xs text-muted-foreground">
                  Média por corrida {totals.avgPerRide} Kz
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-sm">Motoristas ativos</CardTitle>
                  <CardDescription className="text-xs">
                    Média diária estimada
                  </CardDescription>
                </div>
                <div className="rounded-full bg-sky-500 p-2 text-white">
                  <Users className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {Math.max(10, Math.round(totals.totalRides * 0.25))}
                </div>
                <div className="text-xs text-muted-foreground">
                  Ativos (estimado)
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-sm">Tempo médio</CardTitle>
                  <CardDescription className="text-xs">
                    Tempo por corrida (estimado)
                  </CardDescription>
                </div>
                <div className="rounded-full bg-violet-500 p-2 text-white">
                  <Clock className="w-4 h-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  ~{Math.round(8 + Math.random() * 10)} min
                </div>
                <div className="text-xs text-muted-foreground">por corrida</div>
              </CardContent>
            </Card>
          </div>

          {/* Chart + Recent Trips */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart (onda/area) */}
            <Card className="lg:col-span-2">
              <CardHeader className="flex items-center justify-between">
                <div>
                  <CardTitle>Corridas — tendência</CardTitle>
                  <CardDescription>
                    Visualize a evolução das corridas no período selecionado
                  </CardDescription>
                </div>
                <div className="text-sm text-muted-foreground">
                  Última atualização: agora
                </div>
              </CardHeader>
              <CardContent>
                <div style={{ width: "100%", height: 320 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={filtered}
                      margin={{ top: 10, right: 18, left: 0, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient
                          id="gradRides"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#6366f1"
                            stopOpacity={0.8}
                          />
                          <stop
                            offset="95%"
                            stopColor="#6366f1"
                            stopOpacity={0.05}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e6e9ef" />
                      <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                      <YAxis />
                      <Tooltip
                        contentStyle={{
                          borderRadius: 8,
                          border: "none",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
                        }}
                      />
                      <Area
                        type="natural"
                        dataKey="rides"
                        stroke="#6366f1"
                        strokeWidth={2}
                        fill="url(#gradRides)"
                        dot={{ r: 2 }}
                        activeDot={{ r: 6 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Recent Trips */}
            <Card>
              <CardHeader>
                <CardTitle>Últimas Corridas</CardTitle>
                <CardDescription>Ativas e recentes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentTrips.map((t, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 bg-white rounded-xl p-3 shadow-sm"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar>
                        {/* use uma fonte real de imagens no teu projeto se quiser */}
                        <AvatarImage
                          src={`https://i.pravatar.cc/40?img=${idx + 10}`}
                        />
                        <AvatarFallback>{t.driver.slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{t.driver}</div>
                        <div className="text-xs text-muted-foreground">
                          {t.user}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold">
                        {t.value.toFixed(2)} Kz
                      </div>
                      <div
                        className={`text-xs mt-1 px-2 py-0.5 rounded-full font-medium ${
                          t.status === "Concluída"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {t.status}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Tabela detalhada */}
          <Card>
            <CardHeader>
              <CardTitle>Histórico detalhado</CardTitle>
              <CardDescription>Tabela com detalhes recentes</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Motorista</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentTrips.map((t, idx) => (
                    <TableRow key={idx}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage
                              src={`https://i.pravatar.cc/40?img=${idx + 20}`}
                            />
                            <AvatarFallback>
                              {t.driver.slice(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{t.driver}</div>
                            <div className="text-xs text-muted-foreground">
                              Veículo: {Math.floor(1000 + Math.random() * 9000)}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{t.user}</TableCell>
                      <TableCell>{t.value.toFixed(2)} Kz</TableCell>
                      <TableCell>{t.date.toLocaleDateString()}</TableCell>
                      <TableCell>
                        <div
                          className={`inline-flex items-center gap-2 px-2 py-1 rounded-full text-xs font-medium ${
                            t.status === "Concluída"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {t.status}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}

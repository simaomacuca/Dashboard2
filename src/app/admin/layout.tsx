// app/(admin)/layout.tsx
// app/dashboard/layout.tsx
import { ReactNode } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Header */}
      <header className="w-full bg-white shadow-sm p-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-800">
          Ceedwork Admin Dashboard
        </h1>
        {/* Aqui você pode adicionar botões de perfil, logout, notificações */}
      </header>

      {/* Conteúdo principal */}
      <main className="flex-1 w-full p-6">{children}</main>

      {/* Footer opcional */}
      <footer className="w-full bg-white p-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Seedwork. Todos os direitos reservados.
      </footer>
    </div>
  );
}

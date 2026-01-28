<<<<<<< HEAD
import { Outlet } from "react-router-dom";
import TrainerSidebar from "./TrainerSidebar";
import TrainerTopbar from "./TrainerTopbar";

export default function TrainerLayout() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#fafafa" }}>
      <TrainerSidebar />

      <div style={{ flex: 1 }}>
        <TrainerTopbar />
        <main style={{ padding: 18 }}>
=======
import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import TrainerSidebar from './TrainerSidebar';
import TrainerTopbar from './TrainerTopbar';

export default function TrainerLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <TrainerSidebar />
      </div>

      {/* Mobile sidebar drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-72 bg-white shadow-xl">
            <TrainerSidebar showClose onClose={() => setSidebarOpen(false)} onNavigate={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 min-w-0">
        <TrainerTopbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="p-4 sm:p-6">
>>>>>>> admin_side
          <Outlet />
        </main>
      </div>
    </div>
  );
}

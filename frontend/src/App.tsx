import Shipments from "./pages/Shipments";
import { useState,useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import "./App.css";
import Analytics from "./pages/Analytics";
import Chat from "./pages/Chat";
type Page = "dashboard" | "customers" | "shipments" | "analytics" | "chat";
interface Message {
  role: "user" | "assistant";
  content: string;
}

function AppContent() {
  const { user, loading, logout } = useAuth();
  const [activePage, setActivePage] = useState<Page>("dashboard");
  const [chatMessages, setChatMessages] = useState<Message[]>(() => {
  try {
    const savedMessages = localStorage.getItem("chatMessages");
    return savedMessages ? JSON.parse(savedMessages) : [];
  } catch {
    return [];
  }
});

useEffect(() => {
  localStorage.setItem("chatMessages", JSON.stringify(chatMessages));
}, [chatMessages]);

  if (loading) {
    return <div className="dashboard-loading">Loading...</div>;
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-mark">R</div>
          <span>RBHU Operations</span>
        </div>

        <p className="sidebar-section-label">WORKSPACE</p>

        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activePage === "dashboard" ? "active" : ""}`}
            onClick={() => setActivePage("dashboard")}
          >
            <span>▦</span> Overview
          </button>

          <button
            className={`nav-item ${activePage === "customers" ? "active" : ""}`}
            onClick={() => setActivePage("customers")}
          >
            <span>♙</span> Customers
          </button>

          <button
  className={`nav-item ${activePage === "shipments" ? "active" : ""}`}
  onClick={() => setActivePage("shipments")}
>
  <span>▣</span> Shipments
</button>

<button
  className={`nav-item ${activePage === "analytics" ? "active" : ""}`}
  onClick={() => setActivePage("analytics")}
>
  <span>▥</span> Sales Analytics
</button>

<button
  className={`nav-item ${activePage === "chat" ? "active" : ""}`}
  onClick={() => setActivePage("chat")}
>
  <span>✦</span> AI Assistant
</button>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{user.name}</strong>
              <p>{user.role}</p>
            </div>
          </div>

          <button className="sidebar-logout" onClick={logout}>
            Logout
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <span>Operations Management Platform</span>
          <span className="topbar-user">{user.email}</span>
        </header>

        {activePage === "dashboard" && <Dashboard />}
        {activePage === "customers" && <Customers />}
        {activePage === "shipments" && <Shipments />}
        {activePage === "analytics" && <Analytics />}
        {activePage === "chat" && (
  <Chat
    messages={chatMessages}
    setMessages={setChatMessages}
  />
)}
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;

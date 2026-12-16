import React, { useState } from "react";

export const UniBrokerDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"overview" | "brokers" | "apiKeys" | "orders" | "webhooks">("overview");

  const brokerList = [
    { id: "zerodha", name: "Zerodha (Kite)", status: "DEVELOPMENT", caps: "Auth, Orders, Portfolio, Live Ticks" },
    { id: "angel-one", name: "Angel One (SmartAPI)", status: "DEVELOPMENT", caps: "Auth, Orders, Portfolio, Live Ticks" },
    { id: "dhan", name: "Dhan (DhanHQ)", status: "DEVELOPMENT", caps: "Auth, Orders, Portfolio, Live Ticks" },
    { id: "fyers", name: "FYERS (API v3)", status: "DEVELOPMENT", caps: "Auth, Orders, Portfolio, Live Ticks" },
    { id: "upstox", name: "Upstox (v2)", status: "DEVELOPMENT", caps: "Auth, Orders, Portfolio, Quotes" },
    { id: "paytm-money", name: "Paytm Money", status: "DOCUMENTED", caps: "Auth, Orders, Portfolio" },
    { id: "groww", name: "Groww", status: "DOCUMENTED", caps: "Auth, Orders, Portfolio" },
    { id: "icici-direct", name: "ICICI Direct (Breeze)", status: "DOCUMENTED", caps: "Auth, Orders, Portfolio, Ticks" },
    { id: "kotak-neo", name: "Kotak Neo", status: "DOCUMENTED", caps: "Auth, Orders, Portfolio, Ticks" },
    { id: "five-paisa", name: "5paisa (Xstream)", status: "DOCUMENTED", caps: "Auth, Orders, Portfolio, Ticks" },
    { id: "motilal-oswal", name: "Motilal Oswal", status: "DOCUMENTED", caps: "Auth, Orders, Portfolio" },
    { id: "pocketful", name: "Pocketful", status: "DOCUMENTED", caps: "Auth, Orders, Portfolio" },
    { id: "sharekhan", name: "Sharekhan", status: "DOCUMENTED", caps: "Auth, Orders, Portfolio" },
    { id: "iifl", name: "IIFL Markets", status: "DOCUMENTED", caps: "Auth, Orders, Portfolio" },
  ];

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: "20px", background: "#f8fafc", minHeight: "100vh" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #e2e8f0", paddingBottom: "15px" }}>
        <div>
          <h1 style={{ margin: 0, color: "#0f172a" }}>⚡ UniBroker Developer Portal</h1>
          <p style={{ margin: "4px 0 0", color: "#64748b" }}>Unified Indian Stockbroker API Gateway Dashboard</p>
        </div>
        <div style={{ background: "#dcfce7", color: "#166534", padding: "6px 12px", borderRadius: "20px", fontWeight: "bold" }}>
          System Online (Port 3000)
        </div>
      </header>

      <nav style={{ display: "flex", gap: "10px", margin: "20px 0" }}>
        {(["overview", "brokers", "apiKeys", "orders", "webhooks"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              border: "none",
              background: activeTab === tab ? "#2563eb" : "#e2e8f0",
              color: activeTab === tab ? "#fff" : "#334155",
              cursor: "pointer",
              fontWeight: "600",
              textTransform: "capitalize",
            }}
          >
            {tab}
          </button>
        ))}
      </nav>

      {activeTab === "overview" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
          <div style={{ background: "#fff", padding: "20px", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
            <h3 style={{ margin: 0, color: "#64748b" }}>Supported Brokers</h3>
            <h2 style={{ margin: "10px 0 0", fontSize: "32px", color: "#2563eb" }}>14 Official</h2>
          </div>
          <div style={{ background: "#fff", padding: "20px", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
            <h3 style={{ margin: 0, color: "#64748b" }}>SDK Targets</h3>
            <h2 style={{ margin: "10px 0 0", fontSize: "32px", color: "#16a34a" }}>8 Platforms</h2>
          </div>
          <div style={{ background: "#fff", padding: "20px", borderRadius: "8px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
            <h3 style={{ margin: 0, color: "#64748b" }}>Token Security</h3>
            <h2 style={{ margin: "10px 0 0", fontSize: "32px", color: "#9333ea" }}>AES-256-GCM</h2>
          </div>
        </div>
      )}

      {activeTab === "brokers" && (
        <div style={{ background: "#fff", borderRadius: "8px", padding: "20px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" }}>
          <h2>Broker Integration Capability Matrix</h2>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
            <thead>
              <tr style={{ borderBottom: "2px solid #e2e8f0" }}>
                <th style={{ padding: "10px" }}>Broker</th>
                <th style={{ padding: "10px" }}>Status</th>
                <th style={{ padding: "10px" }}>Capabilities</th>
              </tr>
            </thead>
            <tbody>
              {brokerList.map((b) => (
                <tr key={b.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                  <td style={{ padding: "10px", fontWeight: "bold" }}>{b.name}</td>
                  <td style={{ padding: "10px" }}>
                    <span style={{ padding: "4px 8px", borderRadius: "4px", background: "#e0f2fe", color: "#0369a1", fontSize: "12px", fontWeight: "bold" }}>
                      {b.status}
                    </span>
                  </td>
                  <td style={{ padding: "10px", color: "#475569" }}>{b.caps}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default UniBrokerDashboard;

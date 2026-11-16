
import { useEffect, useState } from "react";
import { getDashboardData } from "../services/dashboardService";
import type { Customer, Shipment, ShipmentStatus } from "../types";

const statusLabels: Record<ShipmentStatus, string> = {
  PENDING: "Pending",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  IN_TRANSIT: "In Transit",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

const statusColors: Record<ShipmentStatus, string> = {
  PENDING: "#d97706",
  PROCESSING: "#2563eb",
  SHIPPED: "#7c3aed",
  IN_TRANSIT: "#0891b2",
  DELIVERED: "#16a34a",
  CANCELLED: "#dc2626",
};

export default function Dashboard() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    try {
      setError("");
      const data = await getDashboardData();
      setCustomers(data.customers);
      setShipments(data.shipments);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load dashboard data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadDashboard();
  }, []);

  const statusCounts = Object.keys(statusLabels).map((key) => {
    const status = key as ShipmentStatus;
    return {
      status,
      count: shipments.filter((shipment) => shipment.status === status).length,
    };
  });

  const deliveredCount = shipments.filter(
    (shipment) => shipment.status === "DELIVERED"
  ).length;

  if (loading) {
    return <div className="dashboard-loading">Loading dashboard...</div>;
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <p>{error}</p>
        <button onClick={loadDashboard}>Try again</button>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <p className="dashboard-eyebrow">OPERATIONS OVERVIEW</p>
          <h1>Dashboard</h1>
          <p className="dashboard-subtitle">
            Monitor your customers and shipment activity.
          </p>
        </div>
        <button className="refresh-button" onClick={loadDashboard}>
          Refresh data
        </button>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon customers-icon">C</div>
          <div>
            <p>Total customers</p>
            <h2>{customers.length}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon shipments-icon">S</div>
          <div>
            <p>Total shipments</p>
            <h2>{shipments.length}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon delivered-icon">D</div>
          <div>
            <p>Delivered shipments</p>
            <h2>{deliveredCount}</h2>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon active-icon">A</div>
          <div>
            <p>Active shipments</p>
            <h2>{shipments.length - deliveredCount - statusCounts.find(
              (item) => item.status === "CANCELLED"
            )!.count}</h2>
          </div>
        </div>
      </div>

      <div className="dashboard-content-grid">
        <section className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h3>Shipment status</h3>
              <p>Current distribution across all shipments</p>
            </div>
          </div>

          {shipments.length === 0 ? (
            <p className="empty-state">No shipments available yet.</p>
          ) : (
            <div className="status-list">
              {statusCounts.map(({ status, count }) => (
                <div className="status-row" key={status}>
                  <div className="status-label">
                    <span
                      className="status-dot"
                      style={{ backgroundColor: statusColors[status] }}
                    />
                    <span>{statusLabels[status]}</span>
                  </div>
                  <div className="status-bar-container">
                    <div className="status-bar">
                      <div
                        className="status-bar-fill"
                        style={{
                          width: `${(count / shipments.length) * 100}%`,
                          backgroundColor: statusColors[status],
                        }}
                      />
                    </div>
                    <strong>{count}</strong>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent shipments</h3>
              <p>Latest shipment records</p>
            </div>
          </div>

          {shipments.length === 0 ? (
            <p className="empty-state">No recent shipments.</p>
          ) : (
            <div className="recent-shipments">
              {shipments.slice(0, 5).map((shipment) => (
                <div className="recent-shipment-row" key={shipment.id}>
                  <div>
                    <strong>{shipment.trackingNo}</strong>
                    <p>{shipment.customer.name}</p>
                  </div>
                  <span
                    className="shipment-status-badge"
                    style={{
                      color: statusColors[shipment.status],
                      backgroundColor: `${statusColors[shipment.status]}15`,
                    }}
                  >
                    {statusLabels[shipment.status]}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

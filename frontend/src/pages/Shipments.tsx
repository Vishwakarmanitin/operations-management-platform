import { io } from "socket.io-client";
import { useCallback,useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import type { Customer, Shipment, ShipmentStatus } from "../types";

const statuses: ShipmentStatus[] = [
  "PENDING",
  "PROCESSING",
  "SHIPPED",
  "IN_TRANSIT",
  "DELIVERED",
  "CANCELLED",
];

const statusLabels: Record<ShipmentStatus, string> = {
  PENDING: "Pending",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  IN_TRANSIT: "In Transit",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

const emptyForm = {
  trackingNo: "",
  description: "",
  customerId: "",
};

export default function Shipments() {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadData = useCallback(async () => {
  try {
    setError("");

    const [shipmentResponse, customerResponse] = await Promise.all([
      apiRequest<Shipment[]>("/shipments"),
      apiRequest<Customer[]>("/customers"),
    ]);

    setShipments(shipmentResponse.data);
    setCustomers(customerResponse.data);
  } catch (err) {
    setError(err instanceof Error ? err.message : "Unable to load data");
  } finally {
    setLoading(false);
  }
}, []);

useEffect(() => {
  void loadData();
}, [loadData]);

  useEffect(() => {
const socket = io(
  import.meta.env.VITE_SOCKET_URL || "http://localhost:5000"
);
  socket.on(
    "shipment_status_changed",
    (event: { shipmentId: string; status: ShipmentStatus }) => {
      setShipments((currentShipments) =>
        currentShipments.map((shipment) =>
          shipment.id === event.shipmentId
            ? { ...shipment, status: event.status }
            : shipment
        )
      );

      setSuccess(
        `Shipment status updated in real time: ${event.status.replace("_", " ")}`
      );
    }
  );

  return () => {
    socket.disconnect();
  };
}, []);
  const handleCreate = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (form.trackingNo.trim().length < 3) {
      setError("Tracking number must contain at least 3 characters.");
      return;
    }

    if (!form.customerId) {
      setError("Please select a customer.");
      return;
    }

    setSaving(true);

    try {
      await apiRequest<Shipment>("/shipments", {
        method: "POST",
        body: JSON.stringify({
          trackingNo: form.trackingNo.trim(),
          description: form.description.trim(),
          customerId: form.customerId,
        }),
      });

      setSuccess("Shipment created successfully.");
      setForm(emptyForm);
      setShowForm(false);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create shipment");
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (
    shipmentId: string,
    status: ShipmentStatus
  ) => {
    setError("");
    setSuccess("");

    try {
      await apiRequest<Shipment>(`/shipments/${shipmentId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });

      setSuccess("Shipment status updated successfully.");
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update status");
    }
  };

  return (
    <div className="management-page">
      <div className="management-heading">
        <div>
          <p className="dashboard-eyebrow">LOGISTICS MANAGEMENT</p>
          <h1>Shipments</h1>
          <p className="dashboard-subtitle">
            Create shipments and track their delivery progress.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setError("");
            setSuccess("");
            setShowForm(!showForm);
          }}
          disabled={customers.length === 0}
        >
          + Create shipment
        </button>
      </div>

      {error && <div className="management-alert error-alert">{error}</div>}
      {success && (
        <div className="management-alert success-alert">{success}</div>
      )}

      {customers.length === 0 && !loading && (
        <div className="management-alert error-alert">
          Add a customer before creating a shipment.
        </div>
      )}

      {showForm && (
        <section className="management-panel">
          <div className="panel-heading">
            <div>
              <h3>Create new shipment</h3>
              <p>Assign a tracking number and customer.</p>
            </div>
            <button
              className="close-button"
              onClick={() => setShowForm(false)}
              type="button"
            >
              ✕
            </button>
          </div>

          <form className="customer-form" onSubmit={handleCreate}>
            <label>
              Tracking number *
              <input
                value={form.trackingNo}
                onChange={(event) =>
                  setForm({ ...form, trackingNo: event.target.value })
                }
                placeholder="e.g. TRK-1002"
                minLength={3}
                required
              />
            </label>

            <label>
              Customer *
              <select
                value={form.customerId}
                onChange={(event) =>
                  setForm({ ...form, customerId: event.target.value })
                }
                required
              >
                <option value="">Select a customer</option>
                {customers.map((customer) => (
                  <option key={customer.id} value={customer.id}>
                    {customer.name} ({customer.email})
                  </option>
                ))}
              </select>
            </label>

            <label style={{ gridColumn: "1 / -1" }}>
              Description
              <input
                value={form.description}
                onChange={(event) =>
                  setForm({ ...form, description: event.target.value })
                }
                placeholder="Shipment description (optional)"
              />
            </label>

            <div className="form-actions">
              <button
                type="button"
                className="secondary-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="primary-button"
                disabled={saving}
              >
                {saving ? "Creating..." : "Create shipment"}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="management-panel">
        <div className="customer-toolbar">
          <div>
            <h3>All shipments</h3>
            <p>{shipments.length} shipment records</p>
          </div>
          <button className="secondary-button" onClick={() => void loadData()}>
            Refresh
          </button>
        </div>

        {loading ? (
          <p className="empty-state">Loading shipments...</p>
        ) : shipments.length === 0 ? (
          <p className="empty-state">No shipments available yet.</p>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Tracking number</th>
                  <th>Customer</th>
                  <th>Description</th>
                  <th>Created</th>
                  <th>Status</th>
                  <th>Update status</th>
                </tr>
              </thead>
              <tbody>
                {shipments.map((shipment) => (
                  <tr key={shipment.id}>
                    <td>
                      <strong>{shipment.trackingNo}</strong>
                    </td>
                    <td>{shipment.customer.name}</td>
                    <td>{shipment.description || "—"}</td>
                    <td>
                      {new Date(shipment.createdAt).toLocaleDateString()}
                    </td>
                    <td>
                      <span
                        className={`shipment-table-status status-${shipment.status.toLowerCase()}`}
                      >
                        {statusLabels[shipment.status]}
                      </span>
                    </td>
                    <td>
                      <select
                        className="status-select"
                        value={shipment.status}
                        onChange={(event) =>
                          void handleStatusChange(
                            shipment.id,
                            event.target.value as ShipmentStatus
                          )
                        }
                      >
                        {statuses.map((status) => (
                          <option key={status} value={status}>
                            {statusLabels[status]}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

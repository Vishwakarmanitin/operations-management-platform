
import { useEffect, useMemo, useState } from "react";
import { apiRequest } from "../services/api";
import type { Customer } from "../types";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  address: "",
};

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadCustomers = async () => {
    try {
      setError("");
      const response = await apiRequest<Customer[]>("/customers");
      setCustomers(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load customers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadCustomers();
  }, []);

  const filteredCustomers = useMemo(() => {
    const query = search.toLowerCase().trim();

    return customers.filter(
      (customer) =>
        customer.name.toLowerCase().includes(query) ||
        customer.email.toLowerCase().includes(query) ||
        (customer.phone || "").toLowerCase().includes(query)
    );
  }, [customers, search]);

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setSuccess("");
    setShowForm(true);
  };

  const openEditForm = (customer: Customer) => {
    setEditingId(customer.id);
    setForm({
      name: customer.name,
      email: customer.email,
      phone: customer.phone || "",
      address: customer.address || "",
    });
    setError("");
    setSuccess("");
    setShowForm(true);
  };


const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  setSaving(false);
  setError("");
  setSuccess("");

  const name = form.name.trim();
  const email = form.email.trim();
  const phone = form.phone.trim();

  if (!/^[A-Za-z ]{2,}$/.test(name)) {
    setError("Name must contain at least 2 characters and only letters and spaces.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError("Please enter a valid email address.");
    return;
  }

  if (phone !== "" && !/^\d{10}$/.test(phone)) {
    setError("Phone number must contain exactly 10 digits.");
    return;
  }

  setSaving(true);

  try {
    const payload = {
      name,
      email,
      phone,
      address: form.address.trim(),
    };

    if (editingId) {
      await apiRequest<Customer>(`/customers/${editingId}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
      setSuccess("Customer updated successfully.");
    } else {
      await apiRequest<Customer>("/customers", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setSuccess("Customer added successfully.");
    }

    setShowForm(false);
    setForm(emptyForm);
    setEditingId(null);
    await loadCustomers();
  } catch (err) {
    setError(err instanceof Error ? err.message : "Unable to save customer");
  } finally {
    setSaving(false);
  }
};


  const handleDelete = async (customer: Customer) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${customer.name}?`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      await apiRequest(`/customers/${customer.id}`, {
        method: "DELETE",
      });
      setSuccess("Customer deleted successfully.");
      await loadCustomers();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to delete customer");
    }
  };

  return (
    <div className="management-page">
      <div className="management-heading">
        <div>
          <p className="dashboard-eyebrow">CUSTOMER MANAGEMENT</p>
          <h1>Customers</h1>
          <p className="dashboard-subtitle">
            Manage your customer records and contact information.
          </p>
        </div>

        <button className="primary-button" onClick={openAddForm}>
          + Add customer
        </button>
      </div>

      {error && <div className="management-alert error-alert">{error}</div>}
      {success && (
        <div className="management-alert success-alert">{success}</div>
      )}

      {showForm && (
        <section className="management-panel customer-form-panel">
          <div className="panel-heading">
            <div>
              <h3>{editingId ? "Edit customer" : "Add new customer"}</h3>
              <p>Enter the customer details below.</p>
            </div>
            <button
              className="close-button"
              onClick={() => setShowForm(false)}
              type="button"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="customer-form">
            <label>
              Full name *
              
<input
  value={form.name}
  onChange={(event) =>
    setForm({ ...form, name: event.target.value })
  }
  placeholder="Enter customer name"
  minLength={2}
  pattern="[A-Za-z ]{2,}"
  title="Only letters and spaces are allowed"
  required
/>

            </label>

            <label>
              Email address *
              <input
                type="email"
                value={form.email}
                onChange={(event) =>
                  setForm({ ...form, email: event.target.value })
                }
                placeholder="customer@example.com"
                required
              />
            </label>

            <label>
              Phone number
              
<input
  type="tel"
  value={form.phone}
  onChange={(event) => {
    const value = event.target.value.replace(/\D/g, "").slice(0, 10);
    setForm({ ...form, phone: value });
  }}
  placeholder="10-digit phone number"
  maxLength={10}
/>

            </label>

            <label>
              Address
              <input
                value={form.address}
                onChange={(event) =>
                  setForm({ ...form, address: event.target.value })
                }
                placeholder="Enter customer address"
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
              <button type="submit" className="primary-button" disabled={saving}>
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update customer"
                    : "Save customer"}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="management-panel">
        <div className="customer-toolbar">
          <div>
            <h3>All customers</h3>
            <p>{customers.length} customer records</p>
          </div>

          <input
            className="search-input"
            placeholder="Search name, email or phone..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        {loading ? (
          <p className="empty-state">Loading customers...</p>
        ) : filteredCustomers.length === 0 ? (
          <p className="empty-state">
            {search ? "No matching customers found." : "No customers added yet."}
          </p>
        ) : (
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <strong>{customer.name}</strong>
                    </td>
                    <td>{customer.email}</td>
                    <td>{customer.phone || "—"}</td>
                    <td>{customer.address || "—"}</td>
                    <td>
                      <div className="table-actions">
                        <button
                          className="edit-button"
                          onClick={() => openEditForm(customer)}
                        >
                          Edit
                        </button>
                        <button
                          className="delete-button"
                          onClick={() => void handleDelete(customer)}
                        >
                          Delete
                        </button>
                      </div>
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

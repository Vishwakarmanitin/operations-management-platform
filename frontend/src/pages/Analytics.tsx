
import { useState } from "react";

interface Summary {
  total_revenue: number;
  total_sales: number;
  total_salespeople: number;
  total_regions: number;
  average_revenue: number;
}

interface RegionRevenue {
  region: string;
  revenue: number;
}

interface SalespersonRevenue {
  salesperson: string;
  revenue: number;
}

interface AnalyticsResult {
  success: boolean;
  summary: Summary;
  revenue_by_region: RegionRevenue[];
  top_salespeople: SalespersonRevenue[];
}

function Analytics() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<AnalyticsResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleAnalyze = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!file) {
      setError("Please select a CSV file.");
      return;
    }

    if (!file.name.toLowerCase().endsWith(".csv")) {
      setError("Only CSV files are supported.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

const analyticsUrl =
  import.meta.env.VITE_ANALYTICS_URL || "http://localhost:5001";

const response = await fetch(`${analyticsUrl}/analyze`, {        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to analyze the file.");
      }

      setResult(data);
      setSuccess("Sales data analyzed successfully.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to the analytics service."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <section className="page-container">
      <div className="page-heading">
        <div>
          <h1>Sales Analytics</h1>
          <p>Upload sales data to generate business insights.</p>
        </div>
      </div>

      <form className="analytics-upload" onSubmit={handleAnalyze}>
        <div className="form-group">
          <label htmlFor="sales-file">Upload Sales CSV</label>
          <input
            id="sales-file"
            type="file"
            accept=".csv,text/csv"
            onChange={(event) => {
              setFile(event.target.files?.[0] || null);
              setError("");
              setSuccess("");
              setResult(null);
            }}
          />
          <small>
            Required columns: salesperson, revenue, region
          </small>
        </div>

        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? "Analyzing..." : "Analyze Sales Data"}
        </button>
      </form>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {result && (
        <>
          <div className="stats-grid analytics-stats">
            <div className="stat-card">
              <span>Total Revenue</span>
              <strong>{formatCurrency(result.summary.total_revenue)}</strong>
            </div>
            <div className="stat-card">
              <span>Total Sales</span>
              <strong>{result.summary.total_sales}</strong>
            </div>
            <div className="stat-card">
              <span>Salespeople</span>
              <strong>{result.summary.total_salespeople}</strong>
            </div>
            <div className="stat-card">
              <span>Regions</span>
              <strong>{result.summary.total_regions}</strong>
            </div>
            <div className="stat-card">
              <span>Average Revenue</span>
              <strong>{formatCurrency(result.summary.average_revenue)}</strong>
            </div>
          </div>

          <div className="analytics-grid">
            <div className="dashboard-card">
              <h2>Revenue by Region</h2>
              {result.revenue_by_region.map((item) => {
                const maxRevenue = Math.max(
                  ...result.revenue_by_region.map((r) => r.revenue),
                  1
                );

                return (
                  <div className="analytics-bar-item" key={item.region}>
                    <div className="analytics-bar-label">
                      <span>{item.region}</span>
                      <strong>{formatCurrency(item.revenue)}</strong>
                    </div>
                    <div className="analytics-bar-track">
                      <div
                        className="analytics-bar-fill"
                        style={{
                          width: `${(item.revenue / maxRevenue) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="dashboard-card">
              <h2>Top 5 Salespeople</h2>
              {result.top_salespeople.map((item, index) => {
                const maxRevenue = Math.max(
                  ...result.top_salespeople.map((r) => r.revenue),
                  1
                );

                return (
                  <div className="analytics-bar-item" key={item.salesperson}>
                    <div className="analytics-bar-label">
                      <span>
                        {index + 1}. {item.salesperson}
                      </span>
                      <strong>{formatCurrency(item.revenue)}</strong>
                    </div>
                    <div className="analytics-bar-track">
                      <div
                        className="analytics-bar-fill salesperson-fill"
                        style={{
                          width: `${(item.revenue / maxRevenue) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Analytics;

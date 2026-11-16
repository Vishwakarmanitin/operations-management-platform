
import { useState, type FormEvent } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, register } = useAuth();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (isRegister) {
        await register(name, email, password);
      } else {
        await login(email, password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-brand">
        <div className="brand-logo">R</div>
        <h1>RBHU Operations</h1>
        <p>One platform. Complete operational visibility.</p>

        <div className="auth-feature">
          <div>01</div>
          <span>Manage customers and shipments</span>
        </div>
        <div className="auth-feature">
          <div>02</div>
          <span>Monitor operations in real time</span>
        </div>
        <div className="auth-feature">
          <div>03</div>
          <span>Turn sales data into insights</span>
        </div>
      </section>

      <section className="auth-form-section">
        <div className="auth-card">
          <span className="eyebrow">OPERATIONS PLATFORM</span>

          <h2>{isRegister ? "Create your account" : "Welcome back"}</h2>
          <p className="auth-description">
            {isRegister
              ? "Register to access the operations dashboard."
              : "Sign in to continue to your workspace."}
          </p>

          <form onSubmit={handleSubmit}>
            {isRegister && (
              <label>
                Full name
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  minLength={2}
                  required
                />
              </label>
            )}

            <label>
              Email address
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </label>

            <label>
              Password
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={isRegister ? 8 : 1}
                required
              />
            </label>

            {error && <div className="form-error">{error}</div>}

            <button className="primary-button auth-submit" disabled={submitting}>
              {submitting
                ? "Please wait..."
                : isRegister
                  ? "Create account"
                  : "Sign in"}
            </button>
          </form>

          <p className="auth-switch">
            {isRegister ? "Already have an account?" : "New to RBHU Operations?"}
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
              }}
            >
              {isRegister ? "Sign in" : "Create account"}
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}

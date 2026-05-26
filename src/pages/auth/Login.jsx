import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await login(email, password);
      navigate("/app");
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-panel">
        <h1>Login</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          <Input label="Email" type="email" placeholder="name@hospital.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Input label="Password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />
          {error ? <div className="auth-error">{error}</div> : null}
          <Button type="submit">Sign in</Button>
        </form>
        <p className="auth-foot">
          Don&apos;t have an account? <Link to="/auth/signup">Create one</Link>
        </p>
      </div>
    </div>
  );
}

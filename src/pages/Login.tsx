import { useState } from "react";
import omnitrix from "../assets/omnitrix1.jpg";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="login-page d-flex justify-content-center align-items-center">

      <div className="login-card">

        {/* LEFT SIDE IMAGE */}
        <div className="login-left text-center">
          <img src={omnitrix} alt="Omnitrix" className="login-img" />
          <h2>Welcome Back 👽</h2>
          <p>Unlock Alien Powers</p>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="login-right">

          <h3 className="text-center mb-4">Login ⚡</h3>

          <form>

            <input
              type="email"
              placeholder="Enter Email"
              className="form-control mb-3"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Enter Password"
              className="form-control mb-3"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="btn btn-success w-100 mb-3">
              Enter Omnitrix 🔥
            </button>

            <p className="text-center">
              Don't have an account? <span className="signup-link">Sign Up</span>
            </p>

          </form>

        </div>

      </div>

    </div>
  );
}

export default Login;
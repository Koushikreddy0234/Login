import React, { useState } from "react";

const App = () => {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    if (!form.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!form.password.trim()) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    if (validate()) {
      alert("Login Successful ✅");
      console.log(form);
    }
  };

  return (
    <div className="login-container">
      <div className="login">
        <h2 className="form-title">Login Form</h2>

        <div className="input">
          <label>
            UserName :
            <input
              type="text"
              placeholder="enter name"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
            {errors.username && (
              <span style={{ color: "red", fontSize: "12px" }}>
                {errors.username}
              </span>
            )}
          </label>

          <label>
            Password :
            <input
              type="password"
              placeholder="enter Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            {errors.password && (
              <span style={{ color: "red", fontSize: "12px" }}>
                {errors.password}
              </span>
            )}
          </label>

          <div className="button">
            <button className="button" onClick={handleLogin}>
              Login
            </button>

            <p className="signup-prompt">
              Don&apos;t have an account?{" "}
              <a href="#" className="signup-link">
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;

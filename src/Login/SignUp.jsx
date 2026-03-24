import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";
import "./SignUp.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const SignUp = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [errors, setErrors] = useState({});

  // ---------- PASSWORD RULES ----------
  const rules = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[@$!%*?&]/.test(password),
  };

  const isStrong =
    rules.length &&
    rules.upper &&
    rules.lower &&
    rules.number &&
    rules.special;

  // ---------- VALIDATION ----------
  const validateStep1 = () => {
    const newErrors = {};

    if (!/^[A-Za-z ]+$/.test(name))
      newErrors.name = "Only alphabets allowed";

    if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email))
      newErrors.email = "Enter valid Gmail address";

    if (!/^[0-9]{10}$/.test(mobile))
      newErrors.mobile = "Enter valid 10-digit mobile number";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validatePassword = () => {
    const newErrors = {};

    if (!isStrong)
      newErrors.password = "Password does not meet requirements";

    if (password !== confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ---------- API ----------
  const sendOtp = async () => {
    if (!validateStep1()) return;

    try {
      await API.post("api/send-otp/", { email });
      setStep(2);
      setErrors({});
    } catch {
      setErrors({ api: "OTP send failed" });
    }
  };

  const verifyOtp = async () => {
    try {
      await API.post("api/verify-otp/", { email, otp });
      setStep(3);
      setErrors({});
    } catch {
      setErrors({ api: "Invalid OTP" });
    }
  };

  const createAccount = async () => {
    if (!validatePassword()) return;

    try {
      await API.post("api/signup/", {
        name,
        email,
        mobile,
        password,
        confirm_password: confirmPassword,
      });

      alert("Account created successfully ✅");
      navigate("/login");
    } catch {
      setErrors({ api: "Signup failed" });
    }
  };

  // ---------- UI ----------
  return (
    <div className="auth-card">
      <h2>Create Account</h2>

      {errors.api && <p className="error-text">{errors.api}</p>}

      {step === 1 && (
        <>
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={errors.name ? "error-input" : ""}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={errors.email ? "error-input" : ""}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}

          <input
            placeholder="Mobile"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className={errors.mobile ? "error-input" : ""}
          />
          {errors.mobile && <span className="error-text">{errors.mobile}</span>}

          <button onClick={sendOtp}>Send OTP</button>
        </>
      )}

      {step === 2 && (
        <>
          <input
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <button onClick={verifyOtp}>Verify OTP</button>
        </>
      )}

      {step === 3 && (
        <>
          {/* PASSWORD FIELD */}
          <div className="password-box">
            <input
              type={showPass ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={errors.password ? "error-input" : ""}
            />
            <span onClick={() => setShowPass(!showPass)}>
              {showPass ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* PASSWORD RULES */}
          <ul className="password-rules">
            <li className={rules.length ? "valid" : ""}>Minimum 8 characters</li>
            <li className={rules.upper ? "valid" : ""}>
              At least one uppercase letter
            </li>
            <li className={rules.lower ? "valid" : ""}>
              At least one lowercase letter
            </li>
            <li className={rules.number ? "valid" : ""}>
              At least one number
            </li>
            <li className={rules.special ? "valid" : ""}>
              At least one special character
            </li>
          </ul>

          {/* CONFIRM PASSWORD */}
          <div className="password-box">
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm Password"
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={errors.confirmPassword ? "error-input" : ""}
            />
            <span onClick={() => setShowConfirm(!showConfirm)}>
              {showConfirm ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {errors.confirmPassword && (
            <span className="error-text">{errors.confirmPassword}</span>
          )}

          <button onClick={createAccount}>Create Account</button>
        </>
      )}

      <p>
        Already have account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
};

export default SignUp;
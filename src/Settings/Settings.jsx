import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Settings.css";
import {
  FaLock,
  FaShieldAlt,
  FaFileAlt,
  FaUserTimes,
  FaChevronRight,
  FaTrash,
  FaArrowLeft,
} from "react-icons/fa";

const Settings = () => {
  const navigate = useNavigate();
  const [showConfirm, setShowConfirm] = useState(false);

  // 🔥 DELETE ACCOUNT FUNCTION
  const handleDeleteAccount = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("isAuthenticated");

    window.dispatchEvent(new Event("authChange"));

    setShowConfirm(false);

    alert("Your account has been permanently deleted");

    navigate("/login");
  };

  return (
    <div className="Settings-Page">
      <div className="settings-inner">

        {/* ✅ HEADER */}
        <div className="setting-header">
          <button
            className="settings-back-btn"
            onClick={() => navigate(-1)}
          >
            <FaArrowLeft />
          </button>

          <h2 className="Setting-heading">Settings</h2>

          {/* Invisible spacer to keep title centered */}
          <div className="header-spacer" />
        </div>

        <div className="Setting-List">

        <div
          className="Setting-items"
          onClick={() => navigate("/ChangePassword")}
        >
          <FaLock />
          <span>Change Password</span>
          <FaChevronRight />
        </div>

        <div
          className="Setting-items"
          onClick={() => navigate("/Privacy")}
        >
          <FaShieldAlt />
          <span>Privacy & Policy</span>
          <FaChevronRight />
        </div>

        <div
          className="Setting-items"
          onClick={() => navigate("/Terms")}
        >
          <FaFileAlt />
          <span>Terms & Conditions</span>
          <FaChevronRight />
        </div>

        {/* DELETE ACCOUNT */}
        <div
          className="Setting-items danger"
          onClick={() => setShowConfirm(true)}
        >
          <FaUserTimes />
          <span>Delete Account</span>
          <FaChevronRight />
        </div>

        </div>

      </div>{/* end settings-inner */}

      {/* CONFIRMATION POPUP */}
      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal-box">
            <div className="modal-icon">
              <FaTrash />
            </div>

            <p className="modal-text">
              Are you sure you want to <br />
              <strong>delete your account permanently?</strong>
            </p>

            <div className="modal-actions">

              <button
                className="btn-no"
                onClick={() => setShowConfirm(false)}
              >
                No
              </button>

              <button
                className="btn-yes"
                onClick={handleDeleteAccount}
              >
                Yes, Delete
              </button>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Settings;
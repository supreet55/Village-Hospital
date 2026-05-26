import { useState } from "react";
import { FiUser, FiSettings, FiBell, FiLock, FiSave } from "react-icons/fi";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [formData, setFormData] = useState({
    // Profile
    fullName: "Admin User",
    email: "admin@hospital.com",
    phone: "+91 9876543210",
    role: "Hospital Administrator",
    
    // Hospital Info
    hospitalName: "Village Hospital",
    hospitalEmail: "contact@villagehospital.com",
    hospitalPhone: "+91 1234567890",
    hospitalAddress: "123 Medical Avenue, Health City, State 12345",
    licensingNumber: "HOS-2024-001",
    
    // Notifications
    emailNotifications: true,
    smsNotifications: false,
    appointmentReminders: true,
    criticalAlerts: true,
    billingUpdates: true,
    
    // System
    timezone: "IST",
    language: "English",
    timeFormat: "12-hour",
    currencySymbol: "₹",
  });

  const [saved, setSaved] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleToggle = (field) => {
    setFormData((prev) => ({ ...prev, [field]: !prev[field] }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <section className="settings-page">
      <div className="settings-header">
        <h1>Settings</h1>
      </div>

      <div className="settings-container">
        {/* Settings Tabs */}
        <div className="settings-tabs">
          <button
            className={`settings-tab ${activeTab === "profile" ? "active" : ""}`}
            onClick={() => setActiveTab("profile")}
          >
            <FiUser /> Profile
          </button>
          <button
            className={`settings-tab ${activeTab === "hospital" ? "active" : ""}`}
            onClick={() => setActiveTab("hospital")}
          >
            <FiSettings /> Hospital Info
          </button>
          <button
            className={`settings-tab ${activeTab === "notifications" ? "active" : ""}`}
            onClick={() => setActiveTab("notifications")}
          >
            <FiBell /> Notifications
          </button>
          <button
            className={`settings-tab ${activeTab === "system" ? "active" : ""}`}
            onClick={() => setActiveTab("system")}
          >
            <FiSettings /> System
          </button>
          <button
            className={`settings-tab ${activeTab === "security" ? "active" : ""}`}
            onClick={() => setActiveTab("security")}
          >
            <FiLock /> Security
          </button>
        </div>

        {/* Settings Content */}
        <div className="settings-content">
          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="settings-section">
              <h2>User Profile</h2>
              <div className="form-grid">
                <Input
                  label="Full Name"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange("fullName", e.target.value)}
                />
                <Input
                  label="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                />
                <div className="field">
                  <span className="field-label">Role</span>
                  <select
                    className="field-input"
                    value={formData.role}
                    onChange={(e) => handleInputChange("role", e.target.value)}
                  >
                    <option>Hospital Administrator</option>
                    <option>Department Head</option>
                    <option>Doctor</option>
                    <option>Nurse</option>
                    <option>Staff</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Hospital Info Tab */}
          {activeTab === "hospital" && (
            <div className="settings-section">
              <h2>Hospital Information</h2>
              <div className="form-grid">
                <Input
                  label="Hospital Name"
                  value={formData.hospitalName}
                  onChange={(e) => handleInputChange("hospitalName", e.target.value)}
                />
                <Input
                  label="Email"
                  type="email"
                  value={formData.hospitalEmail}
                  onChange={(e) => handleInputChange("hospitalEmail", e.target.value)}
                />
                <Input
                  label="Phone"
                  type="tel"
                  value={formData.hospitalPhone}
                  onChange={(e) => handleInputChange("hospitalPhone", e.target.value)}
                />
                <Input
                  label="Licensing Number"
                  value={formData.licensingNumber}
                  onChange={(e) => handleInputChange("licensingNumber", e.target.value)}
                />
                <Input
                  label="Address"
                  className="full-width"
                  value={formData.hospitalAddress}
                  onChange={(e) => handleInputChange("hospitalAddress", e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === "notifications" && (
            <div className="settings-section">
              <h2>Notification Preferences</h2>
              <div className="notification-settings">
                <div className="notification-item">
                  <div>
                    <strong>Email Notifications</strong>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={formData.emailNotifications}
                      onChange={() => handleToggle("emailNotifications")}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div>
                    <strong>SMS Notifications</strong>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={formData.smsNotifications}
                      onChange={() => handleToggle("smsNotifications")}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div>
                    <strong>Appointment Reminders</strong>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={formData.appointmentReminders}
                      onChange={() => handleToggle("appointmentReminders")}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div>
                    <strong>Critical Alerts</strong>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={formData.criticalAlerts}
                      onChange={() => handleToggle("criticalAlerts")}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-item">
                  <div>
                    <strong>Billing Updates</strong>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={formData.billingUpdates}
                      onChange={() => handleToggle("billingUpdates")}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* System Tab */}
          {activeTab === "system" && (
            <div className="settings-section">
              <h2>System Settings</h2>
              <div className="form-grid">
                <div className="field">
                  <span className="field-label">Timezone</span>
                  <select
                    className="field-input"
                    value={formData.timezone}
                    onChange={(e) => handleInputChange("timezone", e.target.value)}
                  >
                    <option>IST (India Standard Time)</option>
                    <option>GMT</option>
                    <option>EST</option>
                    <option>PST</option>
                  </select>
                </div>

                <div className="field">
                  <span className="field-label">Language</span>
                  <select
                    className="field-input"
                    value={formData.language}
                    onChange={(e) => handleInputChange("language", e.target.value)}
                  >
                    <option>English</option>
                    <option>Hindi</option>
                    <option>Spanish</option>
                    <option>French</option>
                  </select>
                </div>

                <div className="field">
                  <span className="field-label">Time Format</span>
                  <select
                    className="field-input"
                    value={formData.timeFormat}
                    onChange={(e) => handleInputChange("timeFormat", e.target.value)}
                  >
                    <option>12-hour</option>
                    <option>24-hour</option>
                  </select>
                </div>

                <div className="field">
                  <span className="field-label">Currency</span>
                  <select
                    className="field-input"
                    value={formData.currencySymbol}
                    onChange={(e) => handleInputChange("currencySymbol", e.target.value)}
                  >
                    <option>₹ (INR)</option>
                    <option>$ (USD)</option>
                    <option>€ (EUR)</option>
                    <option>£ (GBP)</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <div className="settings-section">
              <h2>Security Settings</h2>
              <div className="security-info">
                <div className="security-card">
                  <h3>Change Password</h3>
                  <p>Update your password to keep your account secure</p>
                  <Button>Change Password</Button>
                </div>

                <div className="security-card">
                  <h3>Two-Factor Authentication</h3>
                  <p>Add an extra layer of security to your account</p>
                  <Button variant="secondary">Enable 2FA</Button>
                </div>

                <div className="security-card">
                  <h3>Active Sessions</h3>
                  <p>Manage devices accessing your account</p>
                  <Button variant="secondary">View Sessions</Button>
                </div>

                <div className="security-card">
                  <h3>Login History</h3>
                  <p>Review your account login activity</p>
                  <Button variant="secondary">View History</Button>
                </div>
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="settings-footer">
            {saved && <p className="save-success">✓ Settings saved successfully</p>}
            <Button onClick={handleSave}>
              <FiSave /> Save Changes
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

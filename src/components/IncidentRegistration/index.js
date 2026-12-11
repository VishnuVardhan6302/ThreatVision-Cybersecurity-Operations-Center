
import  { useState } from "react";

import { GoAlertFill, GoDotFill } from "react-icons/go";
import { IoIosSend } from "react-icons/io";
import { GiCycle } from "react-icons/gi";
import { FaStar } from "react-icons/fa";
import { IoInformationCircle } from "react-icons/io5";
import { MdSecurity, MdOutlineCloudUpload } from "react-icons/md";
import { FiMonitor, FiHeadphones } from "react-icons/fi";

import "./index.css";

const initialFormData = {
  incidentTitle: "",
  severityLevel: "Critical",
  incidentCategory: "",
  detectionSource: "",
  dateandTime: "",
  affectedSystem: "",
  description: "",
  evidence: null,
};

const IncidentRegistration = () => {
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Incident Registered:", formData);

    alert("Incident registered successfully!");
  };

  const handleReset = () => {
    setFormData(initialFormData);

    const fileInput = document.getElementById("evidence");
    if (fileInput) fileInput.value = "";
  };

  return (
    <div className="incident-container">

      {/* Header */}
      <div className="top-container">
        <div className="alert-icon">
          <GoAlertFill />
        </div>

        <div>
          <h1 className="tophead">Incident Registration</h1>
          <p className="topDescription">
            Report and register a new security incident for investigation
            and resolution.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="incident-content">

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="formContainer">

          <div className="form-title">
            <MdSecurity />
            <h2>Incident Details</h2>
          </div>

          <div className="subContainer">

            {/* Incident Title */}
            <div className="cont">
              <label htmlFor="title" className="labelEl">
                Incident Title <FaStar />
              </label>

              <input
                className="inputEl"
                id="title"
                name="incidentTitle"
                type="text"
                placeholder="Enter a brief title"
                value={formData.incidentTitle}
                onChange={handleChange}
                required
              />
            </div>

            {/* Severity */}
            <div className="cont">
              <label htmlFor="level" className="labelEl">
                Severity Level <FaStar />
              </label>

              <select
                name="severityLevel"
                value={formData.severityLevel}
                onChange={handleChange}
                className="inputEl"
                id="level"
                required
              >
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>

            {/* Category */}
            <div className="cont">
              <label htmlFor="category" className="labelEl">
                Incident Category <FaStar />
              </label>

              <select
                name="incidentCategory"
                value={formData.incidentCategory}
                onChange={handleChange}
                className="inputEl"
                id="category"
                required
              >
                <option value="">Select Category</option>
                <option value="Malware">Malware Attack</option>
                <option value="Phishing">Phishing</option>
                <option value="Unauthorized Access">Unauthorized Access</option>
                <option value="Data Breach">Data Breach</option>
                <option value="DDoS">DDoS Attack</option>
                <option value="Ransomware">Ransomware</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Detection Source */}
            <div className="cont">
              <label htmlFor="source" className="labelEl">
                Detection Source <FaStar />
              </label>

              <select
                name="detectionSource"
                value={formData.detectionSource}
                onChange={handleChange}
                className="inputEl"
                id="source"
                required
              >
                <option value="">Select Source</option>
                <option value="SIEM">SIEM Alert</option>
                <option value="Firewall">Firewall</option>
                <option value="IDS/IPS">IDS / IPS</option>
                <option value="Endpoint">Endpoint Detection</option>
                <option value="User Report">User Report</option>
                <option value="Threat Intelligence">Threat Intelligence</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Date and Time */}
            <div className="cont">
              <label htmlFor="date" className="labelEl">
                Date & Time <FaStar />
              </label>

              <input
                className="inputEl"
                id="date"
                name="dateandTime"
                type="datetime-local"
                value={formData.dateandTime}
                onChange={handleChange}
                required
              />
            </div>

            {/* Affected Systems */}
            <div className="cont">
              <label htmlFor="system" className="labelEl">
                Affected Systems
              </label>

              <div className="input-with-icon">
                <FiMonitor />
                <input
                  className="inputEl"
                  name="affectedSystem"
                  type="text"
                  id="system"
                  placeholder="e.g. User Portal, Database"
                  value={formData.affectedSystem}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Description */}
            <div className="cont full-width">
              <label htmlFor="description" className="labelEl">
                Description <FaStar />
              </label>

              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="description"
                rows={5}
                placeholder="Provide a detailed description of the incident..."
                required
              />
            </div>

            {/* Evidence */}
            <div className="cont full-width">
              <label htmlFor="evidence" className="labelEl">
                Evidence <span>(Optional)</span>
              </label>

              <label htmlFor="evidence" className="upload-box">
                <MdOutlineCloudUpload className="upload-icon" />

                <h3>
                  {formData.evidence
                    ? formData.evidence.name
                    : "Drag and drop files here or click to upload"}
                </h3>

                <p>Supported formats: PNG, JPG, PDF, DOC (Max 10MB)</p>

                <input
                  id="evidence"
                  name="evidence"
                  type="file"
                  accept=".png,.jpg,.jpeg,.pdf,.doc,.docx"
                  onChange={handleChange}
                  hidden
                />
              </label>
            </div>

          </div>

          {/* Buttons */}
          <div className="btnContainer">
            <button
              className="btn1"
              type="button"
              onClick={handleReset}
            >
              <GiCycle />
              Reset
            </button>

            <button className="btn2" type="submit">
              <IoIosSend />
              Register Incident
            </button>
          </div>

        </form>

        {/* Right Information Section */}
        <div className="container2">

          {/* Information Card */}
          <div className="card-container">
            <div className="security-illustration">
              <MdSecurity />
              <div className="security-circle"></div>
            </div>

            <h2 className="para1">Incident Registration</h2>

            <p className="para2">
              Help us respond faster by providing accurate
              incident details and supporting evidence.
            </p>
          </div>

          {/* Severity Guide */}
          <div className="guide-card">

            <div className="guide-heading">
              <h2>Security Guide</h2>
              <IoInformationCircle />
            </div>

            <div className="severity-item critical">
              <div>
                <GoDotFill />
                <h3>Critical</h3>
              </div>
              <p>Major security threat, immediate action required.</p>
            </div>

            <div className="severity-item high">
              <div>
                <GoDotFill />
                <h3>High</h3>
              </div>
              <p>Significant risk, prompt attention needed.</p>
            </div>

            <div className="severity-item medium">
              <div>
                <GoDotFill />
                <h3>Medium</h3>
              </div>
              <p>Moderate risk, monitor and investigate.</p>
            </div>

            <div className="severity-item low">
              <div>
                <GoDotFill />
                <h3>Low</h3>
              </div>
              <p>Minor issue, low risk.</p>
            </div>

          </div>

          {/* Help Card */}
          <div className="help-card">
            <div className="help-icon">
              <FiHeadphones />
            </div>

            <div>
              <h2>Need Help?</h2>
              <p>
                Contact the Security Operations Center
                for assistance.
              </p>

              <button
                type="button"
                className="contact-btn"
                onClick={() => window.location.href = "mailto:soc@threatvision.com"}
              >
                <FiHeadphones />
                Contact SOC
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default IncidentRegistration;

import { useState } from "react";
import "../styles/TrustCenter.css";

function TrustCenter() {

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const hasUppercase =
    /[A-Z]/.test(password);

  const hasLowercase =
    /[a-z]/.test(password);

  const hasNumber =
    /[0-9]/.test(password);

  const hasSpecial =
    /[!@#$%^&*]/.test(password);

  const hasLength =
    password.length >= 8;

 const emailName =
  username.includes("@")
    ? username.split("@")[0]
    : username;

const containsUsername =
  emailName &&
  password
    .toLowerCase()
    .includes(
      emailName.toLowerCase()
    );

  let score = 0;

  if (hasUppercase) score++;
  if (hasLowercase) score++;
  if (hasNumber) score++;
  if (hasSpecial) score++;
  if (hasLength) score++;

  if (containsUsername)
    score -= 2;
let securityScore =
  Math.max(
    0,
    Math.min(
      score * 20,
      100
    )
  );
  let strength = "Weak";

  if (score >= 4)
    strength = "Strong";
  else if (score >= 3)
    strength = "Medium";

  return (
  <div className="trust-page">

    <h1>
      🛡️ Trust Center
    </h1>

    <p>
      Test your password security
    </p>

    <div className="password-checker">

      <input
        type="text"
        placeholder="Username or Email"
        value={username}
        onChange={(e) =>
          setUsername(
            e.target.value
          )
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(
            e.target.value
          )
        }
      />

      <h3>
        Security Score:
        {" "}
        {securityScore}%
      </h3>

      <h3>
        Strength:
        {" "}
        {strength}
      </h3>

      <div className="checks">

        <p>
          {hasLength ? "✅" : "❌"}
          {" "}
          Minimum 8 characters
        </p>

        <p>
          {hasUppercase ? "✅" : "❌"}
          {" "}
          Uppercase Letter
        </p>

        <p>
          {hasLowercase ? "✅" : "❌"}
          {" "}
          Lowercase Letter
        </p>

        <p>
          {hasNumber ? "✅" : "❌"}
          {" "}
          Number
        </p>

        <p>
          {hasSpecial ? "✅" : "❌"}
          {" "}
          Special Character
        </p>

        <p>
          {!containsUsername
            ? "✅"
            : "❌"}
          {" "}
          Avoid Username
        </p>

      </div>

    </div>

    <div className="tips-section">

      <h2>
        🧠 Cyber Security Tips
      </h2>

      <div className="tips-grid">

        <div className="tip-card">
          <h3>🎣 Phishing</h3>
          <p>
            Never click suspicious
            email links.
          </p>
        </div>

        <div className="tip-card">
          <h3>🔑 Strong Passwords</h3>
          <p>
            Use unique passwords
            for every account.
          </p>
        </div>

        <div className="tip-card">
          <h3>📱 Two Factor Authentication</h3>
          <p>
            Add an extra layer
            of protection.
          </p>
        </div>

        <div className="tip-card">
          <h3>☁ Backup Data</h3>
          <p>
            Always backup important
            files regularly.
          </p>
        </div>

      </div>

    </div>

    <div className="tools-section">

      <h2>
        📄 Document Protection
      </h2>

      <div className="tips-grid">

        <div className="tip-card">
          <h3>🔒 Encrypt Files</h3>
          <p>
            Protect sensitive
            documents using
            encryption.
          </p>
        </div>

        <div className="tip-card">
          <h3>📂 Secure PDFs</h3>
          <p>
            Avoid uploading
            personal information.
          </p>
        </div>

        <div className="tip-card">
          <h3>☁ Cloud Backup</h3>
          <p>
            Keep copies of
            important documents.
          </p>
        </div>

        <div className="tip-card">
          <h3>📤 Verify Uploads</h3>
          <p>
            Double-check files
            before sharing.
          </p>
        </div>

      </div>

    </div>

  </div>
);}
export default TrustCenter;

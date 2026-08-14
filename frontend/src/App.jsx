import { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");

  const login = async () => {
    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message);
        return;
      }

      setToken(data.token);
      setRole(data.role);

      localStorage.setItem("token", data.token);

      setMessage("Login successful!");
    } catch (error) {
      setMessage("Unable to connect to server");
    }
  };

  const accessDashboard = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      setMessage(data.message);
    } catch (error) {
      setMessage("Error accessing dashboard");
    }
  };

  const accessAdmin = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/admin",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      setMessage(data.message);
    } catch (error) {
      setMessage("Error accessing admin route");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1>JWT + RBAC Authentication</h1>

        {!token ? (
          <>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />

            <button onClick={login} style={styles.button}>
              Login
            </button>
          </>
        ) : (
          <>
            <h2>Welcome!</h2>

            <p>
              Role: <strong>{role}</strong>
            </p>

            <button
              onClick={accessDashboard}
              style={styles.button}
            >
              Access Dashboard
            </button>

            <button
              onClick={accessAdmin}
              style={styles.button}
            >
              Access Admin
            </button>
          </>
        )}

        {message && (
          <div style={styles.message}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f2f4f7",
    fontFamily: "Arial",
  },

  card: {
    width: "400px",
    padding: "30px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.1)",
    textAlign: "center",
  },

  input: {
    width: "90%",
    padding: "12px",
    margin: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },

  button: {
    width: "95%",
    padding: "12px",
    margin: "8px",
    border: "none",
    borderRadius: "6px",
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
  },

  message: {
    marginTop: "20px",
    padding: "10px",
    background: "#f3f4f6",
    borderRadius: "6px",
  },
};

export default App;
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { login, logout } from "./store";

function App() {
  const token = useSelector((state) => state.auth.token);
  const dispatch = useDispatch();
  const handleLogin = () => 
  {
    const fakeJWT = "FAKE.JWT.TOKEN.123"; 
    dispatch(login(fakeJWT));
  };

  const handleLogout = () => 
  {
    dispatch(logout()); 
  };

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        minHeight: "100vh",
        padding: "2rem",
        backgroundColor: "#f5f5f5",
      }}
    >
      <h1>Redux + JWT Demo</h1>

      <section
        style={{
          background: "#fff",
          padding: "1rem",
          marginBottom: "1rem",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          maxWidth: "600px",
        }}
      >
        <h2>Redux Concepts</h2>
        <ol>
          <li><b>State</b> – the data your app is holding.</li>
          <li><b>Store</b> – the single place that holds all state.</li>
          <li><b>Reducer</b> – function that decides how state changes.</li>
          <li><b>Action</b> – an object that says “what happened”.</li>
          <li><b>Dispatch</b> – sends actions to the store.</li>
          <li>
            <b>Subscribe</b> – listen for changes (React-Redux does this for us).
          </li>
        </ol>
      </section>

      <section
        style={{
          background: "#fff",
          padding: "1rem",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          maxWidth: "600px",
        }}
      >
        <h2>JWT Login Example</h2>

        {token ? (
          <>
            <p style={{ color: "green" }}>You are logged in ✅</p>
            <p>
              <b>Stored token in Redux:</b> <code>{token}</code>
            </p>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <p style={{ color: "red" }}>You are logged out ❌</p>
            <button onClick={handleLogin}>Login (create fake JWT)</button>
          </>
        )}
      </section>
    </div>
  );
}

export default App;

import React, { useState } from "react";

export default function TasbheeCounter() {
  const [count, setCount] = useState(0);

  function inc() {
    setCount(count => count + 1);
  }

  function dec() {
    setCount(count => (count > 0 ? count - 1 : 0));
  }

  function reset() {
    setCount(0);
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🌸 Tasbhee Counter 🌸</h1>
        <h2 style={styles.count}>{count}</h2>

        <div style={styles.buttons}>
          <button style={styles.minusBtn} onClick={dec}>➖</button>
          <button style={styles.addBtn} onClick={inc}>➕</button>
          <button style={styles.resetBtn} onClick={reset}>✨ Reset</button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(to right, #ffe0f0, #ffd6ec)",
  },
  card: {
    background: "white",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    textAlign: "center",
    width: "300px",
  },
  title: {
    color: "#ff69b4",
    marginBottom: "20px",
  },
  count: {
    fontSize: "48px",
    color: "#ff1493",
  },
  buttons: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "space-between",
  },
  addBtn: {
    backgroundColor: "#ff69b4",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "20px",
    cursor: "pointer",
  },
  minusBtn: {
    backgroundColor: "#ffb6c1",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "20px",
    cursor: "pointer",
  },
  resetBtn: {
    backgroundColor: "#ffc0cb",
    color: "#333",
    border: "none",
    padding: "10px 15px",
    borderRadius: "20px",
    cursor: "pointer",
  },
};

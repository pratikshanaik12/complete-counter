# 🔢 Counter App with Undo / Redo

A simple React counter application that supports **increment, decrement, reset**, along with **Undo** and **Redo** functionality using state history.

---

## ✨ Features
- Increment counter
- Decrement counter (never below 0)
- Reset counter to 0
- Undo previous action
- Redo undone action
- Undo/Redo buttons auto-disable when unavailable

---

## 🧠 Implementation Overview
- `count` → current counter value  
- `undo` → stack storing previous states  
- `redo` → stack storing undone states  

All state-changing actions go through a shared `commit()` helper:
- Saves current state to `undo`
- Clears `redo`
- Updates `count`

---

## 🛠 Tech Stack
- React
- React Hooks (`useState`)

---

## ▶️ Run Locally
```bash
npm install
npm start

// frontend/src/components/Toast.jsx
import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

/* --- Context + hook --- */
const ToastCtx = createContext(null);

export function useToast() {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider />");
  return ctx;
}

/* --- Provider --- */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const remove = useCallback((id) => {
    setToasts((s) => s.filter(t => t.id !== id));
  }, []);

  const show = useCallback((type, message, ms = 4000) => {
    const id = Math.random().toString(36).slice(2, 9);
    setToasts((s) => [...s, { id, type, message }]);
    if (ms > 0) setTimeout(() => remove(id), ms);
    return id;
  }, [remove]);

  const success = useCallback((msg, ms) => show("success", msg, ms), [show]);
  const error = useCallback((msg, ms) => show("error", msg, ms), [show]);
  const info = useCallback((msg, ms) => show("info", msg, ms), [show]);

  return (
    <ToastCtx.Provider value={{ show, success, error, info, remove }}>
      {children}
      <ToastContainer toasts={toasts} onRemove={remove} />
    </ToastCtx.Provider>
  );
}

/* --- Visual container --- */
function ToastContainer({ toasts, onRemove }) {
  useEffect(() => {
    // optional focus trap/animation
  }, [toasts]);

  return (
    <div style={{
      position: "fixed",
      right: 16,
      bottom: 20,
      zIndex: 9999,
      display: "flex",
      flexDirection: "column",
      gap: 10,
      maxWidth: 360,
      pointerEvents: "none"
    }}>
      {toasts.map(t => (
        <Toast key={t.id} toast={t} onClose={() => onRemove(t.id)} />
      ))}
    </div>
  );
}

/* --- Single toast --- */
function Toast({ toast, onClose }) {
  const { type, message } = toast;
  const bg = type === "success" ? "linear-gradient(90deg,#10b981,#06b6d4)" :
             type === "error" ? "linear-gradient(90deg,#ef4444,#f97316)" :
             "linear-gradient(90deg,#64748b,#94a3b8)";

  return (
    <div
      role="status"
      style={{
        pointerEvents: "auto",
        background: bg,
        color: "white",
        padding: "12px 14px",
        borderRadius: 12,
        boxShadow: "0 6px 18px rgba(2,6,23,0.12)",
        display: "flex",
        gap: 12,
        alignItems: "center",
        justifyContent: "space-between",
        fontSize: 14,
      }}
    >
      <div style={{ flex: 1, lineHeight: 1.2 }}>
        <div style={{ fontWeight: 600, marginBottom: 4, textTransform: "capitalize" }}>{type}</div>
        <div style={{ opacity: 0.95 }}>{message}</div>
      </div>

      <button
        onClick={onClose}
        aria-label="close"
        style={{
          marginLeft: 12,
          background: "rgba(255,255,255,0.12)",
          border: 0,
          color: "white",
          padding: "6px 8px",
          borderRadius: 8,
          cursor: "pointer"
        }}
      >
        ✕
      </button>
    </div>
  );
}

"use client";

import { useEffect, useState, createContext, useContext, ReactNode } from "react";

interface ToastContextType {
  showToast: (message: string) => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 2400);
      return () => clearTimeout(timer);
    }
  }, [message]);

  const showToast = (msg: string) => setMessage(msg);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {message && (
        <div
          style={{
            position: "fixed",
            left: "50%",
            bottom: "30px",
            transform: "translateX(-50%)",
            zIndex: 400,
            background: "var(--wm-ink)",
            color: "var(--wm-paper)",
            padding: "15px 26px",
            fontSize: "13px",
            letterSpacing: "0.04em",
            boxShadow: "0 12px 40px rgba(33, 27, 20, 0.28)",
            animation: "wmUp 0.4s cubic-bezier(0.22, 1, 0.36, 1) both",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span style={{ color: "var(--wm-gold2)" }}>✦</span>
          {message}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}

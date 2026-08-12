import { useEffect } from "react";
import { useProgress } from "@/lib/progress-store";

export function ToastBar() {
  const toast = useProgress((s) => s.toast);
  const clear = useProgress((s) => s.clearToast);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(clear, 2800);
    return () => window.clearTimeout(t);
  }, [toast, clear]);

  if (!toast) return null;

  return (
    <div
      role="status"
      className="toast-enter fixed bottom-5 left-1/2 z-50 max-w-[min(92vw,28rem)] -translate-x-1/2 rounded-[var(--radius-md)] border border-border bg-bg-elevated px-4 py-3 text-sm text-fg shadow-[var(--shadow-soft)]"
    >
      {toast}
    </div>
  );
}

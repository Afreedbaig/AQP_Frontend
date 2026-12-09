import { useEffect } from "react";
import { createPortal } from "react-dom";
import "./Toast.css";
function Toast({ message, Onclose }) {
    useEffect(() => {
        if (!message) {
            return;
        }
        const timer = setTimeout(() => {
            Onclose();
        }, 3000);
        return () => clearTimeout(timer);
    }, [message, Onclose]);
    if (!message) return null;

    return createPortal(
        <div className="ToastMain">
            <div className="ToastContainer">
                <span>{message}</span>
                <button className="Toastclose" onClick={() => Onclose()}>
                    x
                </button>
            </div>
        </div>,
        document.body,
    );
}

export default Toast;

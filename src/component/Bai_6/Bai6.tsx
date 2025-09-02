import { useState, useRef, useEffect } from "react";
import "./bai6.css"

export default function ModalFocusInput() {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  return (
    <div className="app-container">
      <h2>Ung dung React voi Modal va Focus Input</h2>
      <button className="open-btn" onClick={() => setIsOpen(true)}>
        Mo Modal
      </button>

      {isOpen && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Dang nhap</h3>
            <input
              ref={inputRef}
              type="text"
              placeholder="Nhập tên người dùng"
              className="modal-input"
            />
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              Dong
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState, useEffect } from "react";

export default function PageTitle() {
  const [name, setName] = useState<string>("");

  useEffect(() => {
    if (name) {
      document.title = `Chao, ${name}!`;
    } else {
      document.title = "Trang web cua ban";
    }
  }, [name]);

  return (
    <div
    >
      <h3>Chao mung ban den voi trang cua chung toi</h3>
      <input
        type="text"
        placeholder="Nhập tên của bạn"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Tieu de trang se thay doi khi ban nhap ten vao truong ten</p>
    </div>
  );
}

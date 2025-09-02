import { useState } from "react";

export default function UserProfile() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <div>
        <h3>Thông tin người dùng</h3>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Nhập tên" value={name} onChange={(e) => setName(e.target.value)} style={{ width: "100%", marginBottom: "10px", padding: "8px", border: "1px solid #ccc", borderRadius: "4px"}}
          />
          <input type="email" placeholder="Nhập email" value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: "100%", marginBottom: "10px", padding: "8px", border: "1px solid #ccc", borderRadius: "4px"}}
          />
          <button type="submit" style={{ padding: "8px 16px", backgroundColor: "green", color: "white", border: "none", borderRadius: "4px"}}>Gửi</button>
        </form>

        {submitted && (
          <div style={{ marginTop: "15px", padding: "10px", backgroundColor: "#e6ffe6", border: "1px solid #b3ffb3", borderRadius: "4px"}}>
            <p><b>Tên:</b> {name}</p>
            <p><b>Email:</b> {email}</p>
          </div>
        )}
      </div>
    </div>
  );
}

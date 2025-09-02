import { useState} from 'react'

export default function Bai1() {
  const [input, setInput] = useState<string>("")

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInput(event.target.value)
  }

  return (
    <div>
      <h2>Kiem tra do dai chuoi nhap vao</h2>
      <input onChange={handleChange} type='text' value={input} placeholder='Nhap vao day' />
      {input.length > 5 && (
        <p style={{ color: "red", marginTop: "10px" }}>
          Chuoi nhap vao dai hon 5 ki tu
        </p>
      )}
    </div>
  )
}

import { useState, useEffect } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'https://api.gofastapi.xyz'

function App() {
  const [items, setItems] = useState([])
  const [newItem, setNewItem] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch(`${API_URL}/items`)
      .then(res => res.json())
      .then(data => setItems(data.items || []))
      .catch(err => console.error(err))
  }, [])

  const addItem = async () => {
    if (!newItem) return
    await fetch(`${API_URL}/items?name=${encodeURIComponent(newItem)}`, { method: 'POST' })
    setMessage(`Added: ${newItem}`)
    setNewItem('')
    const res = await fetch(`${API_URL}/items`)
    const data = await res.json()
    setItems(data.items || [])
  }

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>MyApp</h1>
      <p>{message}</p>
      <input
        value={newItem}
        onChange={e => setNewItem(e.target.value)}
        placeholder="Enter item name"
      />
      <button onClick={addItem}>Add Item</button>
      <h2>Items</h2>
      <ul>
        {items.map((item, i) => <li key={i}>{item.name}</li>)}
      </ul>
    </div>
  )
}

export default App

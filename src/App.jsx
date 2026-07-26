import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchUsers = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      const data = await response.json()
      setUsers(data)
    } catch (err) {
      setError(err.message || 'Unable to load users right now.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  return (
    <main className="app-shell">
      <section className="hero-card">
        <div className="hero-copy">
          <p className="eyebrow">Public API Demo</p>
          <h1>User Directory</h1>
          <p>Browse a live directory of people fetched from JSONPlaceholder.</p>
        </div>
        <button className="refresh-button" onClick={fetchUsers} disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </section>

      {loading && <div className="status">Loading users...</div>}
      {error && <div className="status error">{error}</div>}

      {!loading && !error && users.length === 0 ? (
        <div className="status">No users found.</div>
      ) : (
        <section className="user-grid">
          {users.map((user) => (
            <article key={user.id} className="user-card">
              <div className="avatar">{user.name.charAt(0)}</div>
              <h2>{user.name}</h2>
              <p><strong>Username:</strong> {user.username}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>Company:</strong> {user.company?.name}</p>
              <p><strong>City:</strong> {user.address?.city}</p>
            </article>
          ))}
        </section>
      )}
    </main>
  )
}

export default App

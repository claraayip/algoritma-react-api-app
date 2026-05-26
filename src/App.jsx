import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  // FILTER SEARCH
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">

      {/* HEADER */}
      <div className="header">
        <h1>🚀 React Integrasi API</h1>
        <p>Kelola data pengguna dari JSONPlaceholder API</p>
      </div>

      {/* FORM */}
      <div className="card">
        <h2>Tambah Pengguna Baru</h2>

        <div className="form-grid">

          <div className="input-group">
            <input type="text" placeholder="Nama Lengkap" />
          </div>

          <div className="input-group">
            <input type="email" placeholder="Email" />
          </div>

          <div className="input-group">
            <input type="text" placeholder="Nomor Telepon" />
          </div>

        </div>

        <button
          className="btn"
          onClick={() => {
            setSuccess(true);

            setTimeout(() => {
              setSuccess(false);
            }, 3000);
          }}
        >
          Simpan Data
        </button>

        {success && (
          <p
            style={{
              color: "green",
              marginTop: "15px",
              fontWeight: "bold",
            }}
          >
            ✅ Data berhasil ditambahkan!
          </p>
        )}
      </div>

      {/* TABLE */}
      <div className="card">
        <h2>Daftar Pengguna</h2>

        {/* SEARCH */}
        <input
          type="text"
          className="search"
          placeholder="Cari nama atau email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="table-wrapper">
          <table>

            <thead>
              <tr>
                <th>ID</th>
                <th>Nama</th>
                <th>Email</th>
                <th>Telepon</th>
                <th>Website</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>{user.website}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    Data tidak ditemukan
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>

      {/* FOOTER */}
      <div className="footer">
        © 2026 React Integrasi API
      </div>

    </div>
  );
}

export default App;
import { useEffect, useState } from "react";
import "./UserManagement.css";

export default function UserManagement() {

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [editingUser, setEditingUser] = useState(null);

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    is_active: true
  });


  const loadUsers = () => {

    fetch(`http://127.0.0.1:8000/api/users/?search=${search}`)
      .then(res => res.json())
      .then(data => setUsers(data));
  };


  useEffect(() => {
    loadUsers();
  }, [search]);


  const openEdit = (user) => {

    setEditingUser(user);

    setForm({
      name: user.name,
      mobile: user.mobile,
      is_active: user.is_active
    });
  };


  const updateUser = async () => {

    await fetch(`http://127.0.0.1:8000/api/users/${editingUser.id}/`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    setEditingUser(null);
    loadUsers();
  };


  const deleteUser = async (id) => {

    if (!window.confirm("Delete this user?")) return;

    await fetch(`http://127.0.0.1:8000/api/users/${id}/delete/`, {
      method: "DELETE"
    });

    loadUsers();
  };


  return (

    <div className="user-container">

      <h2>User Management</h2>


      <input
        placeholder="Search user..."
        className="search-box"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />


      <table className="user-table">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {users.map(user => (

            <tr key={user.id}>

              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.mobile}</td>
              <td>{user.is_active ? "Active" : "Blocked"}</td>

              <td>

                <button
                  className="edit-btn"
                  onClick={() => openEdit(user)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteUser(user.id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>


      {editingUser && (

        <div className="modal">

          <div className="modal-content">

            <h3>Edit User</h3>

            <input
              value={form.name}
              onChange={(e) =>
                setForm({...form, name:e.target.value})
              }
              placeholder="Name"
            />

            <input
              value={form.mobile}
              onChange={(e) =>
                setForm({...form, mobile:e.target.value})
              }
              placeholder="Phone"
            />

            <label>

              Active

              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) =>
                  setForm({...form, is_active:e.target.checked})
                }
              />

            </label>


            <div className="modal-buttons">

              <button onClick={updateUser}>
                Save
              </button>

              <button
                onClick={() => setEditingUser(null)}
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}
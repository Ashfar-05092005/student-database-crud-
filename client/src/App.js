import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
import axios from 'axios';

const API = `http://localhost:4000`;

function App() {
  const [people, setPeople] = useState([]);
  const [form, setForm] = useState({
    name: "",
    age: "",
    email: "",
    department: "",
    phone: "",
    address: "",
    year: ""
  });

  // For edit
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({
    name: "",
    age: "",
    email: "",
    department: "",
    phone: "",
    address: "",
    year: ""
  });

  // Load people
  async function load() {
    const res = await axios.get(`${API}/`);
    setPeople(res.data);
  }

  useEffect(() => { load(); }, []);

  // Create person
  async function addPerson(e) {
    e.preventDefault();
    if (!form.name || !form.age || !form.email || !form.department || !form.phone || !form.address || !form.year)
      return alert("Fill all fields");

    const res = await axios.post(`${API}/`, {
      name: form.name,
      age: Number(form.age),
      email: form.email,
      department: form.department,
      phone: Number(form.phone),
      address: form.address,
      year: Number(form.year)
    });

    setPeople([...people, res.data]);
    setForm({ name: "", age: "", email: "", department: "", phone: "", address: "", year: "" });
  }

  // Start edit
  function startEdit(p) {
    setEditId(p._id);
    setEditForm({
      name: p.name,
      age: p.age,
      email: p.email,
      department: p.department,
      phone: p.phone,
      address: p.address,
      year: p.year
    });
  }

  // Cancel edit
  function cancelEdit() {
    setEditId(null);
  }

  // Save edit
  async function saveEdit(id) {
    if (!editForm.name || !editForm.age || !editForm.email || !editForm.department || !editForm.phone || !editForm.address || !editForm.year)
      return alert("Fill all fields");

    const res = await axios.put(`${API}/${id}`, {
      name: editForm.name,
      age: Number(editForm.age),
      email: editForm.email,
      department: editForm.department,
      phone: Number(editForm.phone),
      address: editForm.address,
      year: Number(editForm.year)
    });

    const updatedPeople = people.map((p) =>
      p._id === id ? res.data : p
    );

    setPeople(updatedPeople);
    setEditId(null);
  }

  // Delete person
  async function deletePerson(id) {
    await axios.delete(`${API}/${id}`);
    setPeople(people.filter((p) => p._id !== id));
  }

  return (
    <div className="container mt-5 border border-2">
      <div className='row justify-content-center'>
        <div className='col-md-6'>
          <h2>BIT Student List</h2>
          <hr />
          <form onSubmit={addPerson}>
            <input type='text' className='form-control' placeholder='Enter a name'
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input type='number' className='form-control mt-2' placeholder='Enter an age'
              value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
            <input type='text' className='form-control mt-2' placeholder='Enter an email'
              value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <input type='text' className='form-control mt-2' placeholder='Enter a department'
              value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
            <input type='number' className='form-control mt-2' placeholder='Enter a phone number'
              value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <input type='text' className='form-control mt-2' placeholder='Enter an address'
              value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
            <input type='number' className='form-control mt-2' placeholder='Enter a year'
              value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} />
            <button className='btn btn-primary w-100 mt-2'>Create</button>
          </form>
        </div>
      </div>

      <div className='row mt-5'>
        <div className='col'>
          <h3 className='mb-3'>Student List</h3>
          {people.length === 0 ? (
            <h5>No student found.</h5>
          ) : (
            <table className='table table-bordered table-striped'>
              <thead className='table-dark'>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Email</th>
                  <th>Department</th>
                  <th>Phone</th>
                  <th>Address</th>
                  <th>Year</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {people.map((p) => (
                  <tr key={p._id}>
                    {editId === p._id ? (
                      <>
                        <td><input type='text' className='form-control' value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} /></td>
                        <td><input type='number' className='form-control' value={editForm.age} onChange={(e) => setEditForm({ ...editForm, age: e.target.value })} /></td>
                        <td><input type='text' className='form-control' value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} /></td>
                        <td><input type='text' className='form-control' value={editForm.department} onChange={(e) => setEditForm({ ...editForm, department: e.target.value })} /></td>
                        <td><input type='number' className='form-control' value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} /></td>
                        <td><input type='text' className='form-control' value={editForm.address} onChange={(e) => setEditForm({ ...editForm, address: e.target.value })} /></td>
                        <td><input type='number' className='form-control' value={editForm.year} onChange={(e) => setEditForm({ ...editForm, year: e.target.value })} /></td>
                        <td>
                          <button className='btn btn-success me-2' onClick={() => saveEdit(p._id)}>Save</button>
                          <button className='btn btn-primary' onClick={cancelEdit}>Cancel</button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td>{p.name}</td>
                        <td>{p.age}</td>
                        <td>{p.email}</td>
                        <td>{p.department}</td>
                        <td>{p.phone}</td>
                        <td>{p.address}</td>
                        <td>{p.year}</td>
                        <td>
                          <button className='btn btn-warning me-2' onClick={() => startEdit(p)}>Edit</button>
                          <button className='btn btn-danger' onClick={() => deletePerson(p._id)}>Delete</button>
                        </td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

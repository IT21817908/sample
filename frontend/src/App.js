import { useState } from "react";
import axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [names, setNames] = useState([]);
  const [editId, setEditId] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false); // Track if data is fetched

  // Fetch names from backend
  const fetchNames = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/names");
      setNames(res.data);
      setDataLoaded(true);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch names");
    }
  };

  // Add or Update name
  const submitName = async () => {
    if (!name.trim()) {
      alert("Name cannot be empty!");
      return;
    }

    try {
      let res;
      if (editId) {
        res = await axios.put(`http://localhost:5000/api/names/${editId}`, { name });
        alert(res.data.message);
        setEditId(null);
      } else {
        res = await axios.post("http://localhost:5000/api/names", { name });
        alert(res.data.message);
      }
      setName("");
      if (dataLoaded) fetchNames(); // Only refresh if data has been viewed
    } catch (err) {
      console.error(err);
      alert("Error saving name");
    }
  };

  // Delete a name
  const deleteName = async (id) => {
    if (!window.confirm("Are you sure you want to delete this name?")) return;

    try {
      const res = await axios.delete(`http://localhost:5000/api/names/${id}`);
      alert(res.data.message);
      fetchNames(); // Refresh after deletion
    } catch (err) {
      console.error(err);
      alert("Error deleting name");
    }
  };

  // Start editing a name
  const editName = (item) => {
    setName(item.name);
    setEditId(item._id);
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Name CRUD App</h2>

      {/* Input and Add/Update */}
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />
      <button onClick={submitName}>
        {editId ? "Update" : "Add"}
      </button>

      {/* Button to fetch data */}
      {!dataLoaded && (
        <div style={{ marginTop: 20 }}>
          <button onClick={fetchNames}>View Data</button>
        </div>
      )}

      {/* Show list only if data has been loaded */}
      {dataLoaded && (
        <ul style={{ marginTop: 20 }}>
          {names.map((item) => (
            <li key={item._id}>
              {item.name}
              <button onClick={() => editName(item)}>Edit</button>
              <button onClick={() => deleteName(item._id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;

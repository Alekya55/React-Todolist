import { useState } from 'react';
import './App.css';

function App() {
  const [item, setItem] = useState("");
  const [list, setList] = useState([]);
  const [editItem, setEditItem] = useState(null);

  const handleChange = (e) => {
    setItem(e.target.value);
  };

  const addList = (event) => {
    event.preventDefault();

    if (editItem !== null) {
      const updatedList = [...list];
      updatedList[editItem] = item;
      setList(updatedList);
      setEditItem(null);
    } else {
      setList([...list, item]);
    }
    setItem("");
  };

  const editList = (index) => {
    setItem(list[index]);
    setEditItem(index);
  };

  const deleteList = (index) => {
    const newList = [...list];
    newList.splice(index, 1);
    setList(newList);
  };

  return (
    <div className="App">
      <h1> To-Do LIST</h1>

      <div className="form">
        <input
          value={item}
          onChange={handleChange}
          placeholder="Enter an item..."
        />
        <button className="add-btn" onClick={addList}>
          {editItem !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul className="list">
        {list.map((item, index) => (
          <li key={index} className="list-item">
            <span>{item}</span>
            <div className="btn-group">
              <button className="edit-btn" onClick={() => editList(index)}>
                Edit
              </button>
              <button className="delete-btn" onClick={() => deleteList(index)}>
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

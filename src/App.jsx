import { useState, useEffect } from "react";
import Form from "./components/Form";
import List from "./components/List";
import "./App.css";

function App() {
  const [items, setItems] = useState(() => {
    const storedItems = localStorage.getItem("items");
    return storedItems ? JSON.parse(storedItems) : [];
  });

  const [itemToEdit, setItemToEdit] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  const addOrUpdateItem = (value) => {
    if (itemToEdit) {
      const updatedItems = items.map((item) =>
        item.id === itemToEdit.id ? { ...item, value } : item
      );

      setItems(updatedItems);
      setItemToEdit(null);
    } else {
      const newItem = {
        id: Date.now(),
        value,
        completed: false,
      };

      setItems([...items, newItem]);
    }
  };

  const deleteItem = (id) => {
    const confirmar = confirm("¿Seguro que deseas eliminar este elemento?");

    if (confirmar) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const editItem = (item) => {
    setItemToEdit(item);
  };

  const toggleCompleted = (id) => {
    const updatedItems = items.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );

    setItems(updatedItems);
  };

  const deleteAllItems = () => {
    const confirmar = confirm("¿Seguro que deseas borrar todos los elementos?");

    if (confirmar) {
      setItems([]);
    }
  };

  const filteredItems = items.filter((item) =>
    item.value.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1 className="title">CRUD con LocalStorage</h1>

      <p className="total">
        <strong>Total:</strong> {items.length}
      </p>

      <input
        className="input search"
        type="text"
        placeholder="Buscar elemento..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Form addOrUpdateItem={addOrUpdateItem} itemToEdit={itemToEdit} />

      <List
        items={filteredItems}
        deleteItem={deleteItem}
        editItem={editItem}
        toggleCompleted={toggleCompleted}
      />

      {items.length > 0 && (
        <button className="delete-all-btn" onClick={deleteAllItems}>
          Borrar todos
        </button>
      )}
    </div>
  );
}

export default App;
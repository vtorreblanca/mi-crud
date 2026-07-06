import { useState, useEffect } from "react";
import Form from "./components/Form";
import List from "./components/List";
import "./App.css";

function App() {
  const [items, setItems] = useState([]);
  const [itemToEdit, setItemToEdit] = useState(null);

  // Cargar datos desde localStorage al iniciar
  useEffect(() => {
    const storedItems = JSON.parse(localStorage.getItem("items")) || [];
    setItems(storedItems);
  }, []);

  // Guardar datos en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  // Agregar o actualizar un elemento
  const addOrUpdateItem = (value) => {
    if (itemToEdit) {
      const updatedItems = items.map((item) =>
        item.id === itemToEdit.id
          ? { ...item, value }
          : item
      );

      setItems(updatedItems);
      setItemToEdit(null);
    } else {
      const newItem = {
        id: Date.now(),
        value,
      };

      setItems([...items, newItem]);
    }
  };

  // Eliminar
  const deleteItem = (id) => {
    const confirmar = confirm("¿Seguro que deseas eliminar este elemento?");

    if (confirmar) {
      setItems(items.filter((item) => item.id !== id));
  }
};

  // Editar
  const editItem = (item) => {
    setItemToEdit(item);
  };

  return (
    <div className="app">
      <h1>CRUD con LocalStorage</h1>

      <p><strong>Total:</strong> {items.length}</p>

      <Form
        addOrUpdateItem={addOrUpdateItem}
        itemToEdit={itemToEdit}
      />

      <List
        items={items}
        deleteItem={deleteItem}
        editItem={editItem}
      />
    </div>
  );
}

export default App;
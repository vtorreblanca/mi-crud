function Item({ item, deleteItem, editItem, toggleCompleted }) {
  return (
    <li className="item">
      <span
        className={item.completed ? "completed" : ""}
        onClick={() => toggleCompleted(item.id)}
      >
        {item.value}
      </span>

      <div className="buttons">
        <button className="edit-btn" onClick={() => editItem(item)}>
          Editar
        </button>

        <button className="delete-btn" onClick={() => deleteItem(item.id)}>
          Eliminar
        </button>
      </div>
    </li>
  );
}

export default Item;
import { useState } from "react";

function App() {
  const [list, setList] = useState([]);
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim() === "") return;

    const newItem = {
      id: Date.now(),
      title: text,
      completed: false,
    };

    setList([...list, newItem]);
    setText("");
  };

  const handleDelete = (id) => {
    const updated = list.filter((item) => item.id !== id);
    setList(updated);
  };

  const handleToggle = (id) => {
    const updated = list.map((item) => {
      if (item.id === id) {
        return { ...item, completed: !item.completed };
      }
      return item;
    });

    setList(updated);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto" }}>
      <h2>Мій список справ</h2>

      <div>
        <input
          type="text"
          placeholder="Введи задачу..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button onClick={handleAdd}>Додати</button>
      </div>

      <ul>
        {list.map((item) => (
          <li key={item.id}>
            <span
              onClick={() => handleToggle(item.id)}
              style={{
                textDecoration: item.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {item.title}
            </span>

            <button onClick={() => handleDelete(item.id)}>
              Видалити
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
import { useState } from 'react';

function App() {
  const [notes, setNotes] = useState([]); // Основной массив заметок
  const [inputValue, setInputValue] = useState(''); // Текст новой заметки
  const [searchQuery, setSearchQuery] = useState(''); // Состояние поиска

  // 1. Функция для генерации рандомного цвета
  const getRandomColor = () => {
    return '#' + Math.floor(Math.random() * 16777215).toString(16);
  };

  // 2. Добавление заметки
  const addNote = () => {
    if (inputValue.trim() === '') return;
    
    const newNote = {
      id: Date.now(),
      text: inputValue,
      color: getRandomColor(), // Цвет хранится вместе с текстом
    };
    
    setNotes([...notes, newNote]);
    setInputValue('');
  };

  // 3. Смена местами первой и последней заметки
  const swapNotes = () => {
    if (notes.length < 2) return;

    const newNotes = [...notes];
    const first = newNotes[0];
    const last = newNotes[newNotes.length - 1];

    newNotes[0] = last;
    newNotes[newNotes.length - 1] = first;

    setNotes(newNotes);
  };

  // 4. Фильтрация (не удаляет данные, а просто меняет отображение)
  const filteredNotes = notes.filter((note) =>
    note.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Заметки (useState)</h1>

      {/* Поле ввода и добавление */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Текст заметки..."
        />
        <button onClick={addNote}>Добавить</button>
      </div>

      {/* Поиск */}
      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Поиск по заметкам..."
          style={{ width: '200px' }}
        />
      </div>

      {/* Кнопка перемешивания */}
      <button onClick={swapNotes} style={{ marginBottom: '20px' }}>
        Поменять местами 1-ю и последнюю
      </button>

      {/* Список заметок */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {filteredNotes.map((note) => (
          <div
            key={note.id}
            style={{
              backgroundColor: note.color,
              padding: '15px',
              borderRadius: '8px',
              minWidth: '100px',
              color: '#fff',
              fontWeight: 'bold',
              boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
            }}
          >
            {note.text}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

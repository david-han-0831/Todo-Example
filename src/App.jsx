import React from 'react';
import Header from './components/Header';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import { useTodos } from './hooks/useTodos';
import './styles/App.css';

function App() {
  const { todos, addTodo, toggleTodo, deleteTodo, filter, setFilter, counts } = useTodos();

  return (
    <div className="app-container">
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      <div className="blob blob-3"></div>

      <Header />

      <TaskInput onAdd={addTodo} />

      <FilterBar
        currentFilter={filter}
        setFilter={setFilter}
        counts={counts}
      />

      <TaskList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />

      <div style={{ marginTop: 'auto', color: 'var(--text-secondary)', fontSize: '1rem', opacity: 0.5 }}>
        Press Enter to add • Swipe to delete
      </div>
    </div>
  )
}

export default App;

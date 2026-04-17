import React, { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import AddTaskScreen from './screens/AddTaskScreen';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [screen, setScreen] = useState("home");

  const addTask = (task) => {
    const newTask = {
      id: Date.now(),
      title: task.title,
      description: task.description,
      severity: task.severity,
      date: new Date().toLocaleString(),
      done: false
    };

    setTasks([...tasks, newTask]);
    setScreen("home");
  };

  const toggleDone = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, done: !t.done } : t
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  if (screen === "add") {
    return (
      <AddTaskScreen
        onAdd={addTask}
        goBack={() => setScreen("home")}
      />
    );
  }

  return (
    <HomeScreen
      tasks={tasks}
      goToAdd={() => setScreen("add")}
      onToggle={toggleDone}
      onDelete={deleteTask}
    />
  );
}
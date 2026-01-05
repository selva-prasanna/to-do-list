import React, { useState } from 'react';
import './App.css';
import TaskInput from './components/TaskInput';
import TaskItem from './components/TaskItem';

function App() {
  const [toDoList, setToDoList] = useState([]);

  const addTask = (taskName) => {
    if (!taskName) return; 
    setToDoList([...toDoList, { taskName, checked: false }]);
  };
  

  const deleteTask = (taskName) => {
    setToDoList(toDoList.filter(task => task.taskName !== taskName));
  };

  const toggleCheck = (taskName) => {
    setToDoList(toDoList.map(task =>
      task.taskName === taskName ? { ...task, checked: !task.checked } : task
    ));
  };

  return (
    <div className="container">
      <h1>Todo List</h1>
      <TaskInput addTask={addTask} />
      <div className="toDoList">
        <span>To do</span>
        <ul className="list-items">
          {toDoList.map((task, index) => (
            <TaskItem
              key={index}
              task={task}
              deleteTask={deleteTask}
              toggleCheck={toggleCheck}
            />
          ))}
        </ul>
        {toDoList.length === 0 && <p className='notify'>You are done!</p>}
      </div>
    </div>
  );
}

export default App;

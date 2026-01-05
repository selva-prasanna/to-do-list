import React, { useState } from 'react';

const TaskInput = ({ addTask }) => {
  const [task, setTask] = useState('');

  const handleChange = (event) => setTask(event.target.value);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (task.trim()) {
      addTask(task);
      setTask('');
    }
  };

  return (
    <form className='inputField' onSubmit={handleSubmit}>
      <input
        type="text"
        value={task}
        placeholder='Add items...'
        onChange={handleChange}
      />
      <button type="submit">+</button>
    </form>
  );
};

export default TaskInput;

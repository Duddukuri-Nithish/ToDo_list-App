import React, { useState } from "react";
import "./App.css";

function App() {

  // Todo Array
  const [todosArr, setTodosArr] = useState([
    "I want to attend meeting @10pm",
    "I want to eat food @9am",
    "I want to meet Balayya Babu @12pm",
    "I want to attend class @6pm"
  ]);

  // Input Task
  const [task, setTask] = useState("");

  // Edit Index
  const [updateIndex, setUpdateIndex] = useState(-1);

  // Get Input Data
  function getData(event) {
    setTask(event.target.value);
  }

  // Add Todo
  function addTodo(event) {
    event.preventDefault();

    // Prevent empty task
    if (task.trim() === "") return;

    setTodosArr([...todosArr, task]);

    setTask("");
  }

  // Delete Todo
  function deleteTodo(index) {

    const filteredArr = todosArr.filter((item, ind) => {
      return ind !== index;
    });

    setTodosArr(filteredArr);

    // Reset edit mode if deleted
    if (updateIndex === index) {
      setUpdateIndex(-1);
      setTask("");
    }
  }

  // Edit Todo
  function editTodo(index) {

    setTask(todosArr[index]);

    setUpdateIndex(index);
  }

  // Update Todo
  function update(event) {
    event.preventDefault();

    if (task.trim() === "") return;

    const newArr = [...todosArr];

    newArr[updateIndex] = task;

    setTodosArr(newArr);

    setTask("");

    setUpdateIndex(-1);
  }

  return (
    <div className="container">

      <h1>Todo List</h1>

      {/* Form */}
      <form className="form">

        <input
          type="text"
          placeholder="Enter Task"
          onChange={getData}
          value={task}
        />

        {
          updateIndex === -1 ?

            <button onClick={addTodo}>
              Add Todo
            </button>

            :

            <button onClick={update}>
              Update Todo
            </button>
        }

      </form>

      {/* Todo List */}
      <div className="todos">

        {
          todosArr.map((item, ind) => {
            return (
              <div className="todo" key={ind}>

                <h2>{item}</h2>

                <div className="btns">

                  <button onClick={() => editTodo(ind)}>
                    Edit
                  </button>

                  <button onClick={() => deleteTodo(ind)}>
                    Delete
                  </button>

                </div>

              </div>
            );
          })
        }

      </div>

    </div>
  );
}

export default App;
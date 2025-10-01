// import axios from "axios"; 

const API_URL = "https://jsonplaceholder.typicode.com/todos";

// GET 
async function getTodos() {
  try {
    const res = await axios.get(API_URL + "?_limit=5");
    res.data.forEach(todo => {
      console.log(`ID: ${todo.id}, Title: ${todo.title}`);
    });
  } catch (error) {
    console.log("error:", error);
  }
}

getTodos();

//Post
async function postTodo() {
  try {
    const res = await axios.post(API_URL, {
      title: "Learn Axios",
      completed: false,
      userId: 1
    });
    console.log("Created:", res.data);
  } catch (error) {
    console.log("error:", error);
  }
}

postTodo();

//Put
async function updatePostTodo() {
  try {
    const res = await axios.put(`${API_URL}/1`, {
      id: 2,
      title: "Updated Todo",
      completed: true,
      userId: 1
    });
    console.log("Updated:", res.data);
  } catch (error) {
    console.log("error:", error);
  }
}

updatePostTodo()

//Delete
async function deleteTodo() {
  try {
    const res = await axios.delete(API_URL + "/1");
    console.log("Deleted:", res.status);
  } catch (error) {
    console.log("error:", error);
  }
};

deleteTodo()
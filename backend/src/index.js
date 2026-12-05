const express = require('express');
const app = express();
app.use(express.json());

let tasks = [
  {
    id: 1,
    title: 'Task 1',
    description: 'This is task 1',
  },

  {
    id: 2,
    title: 'Task 2',
    description: 'This is task 2',
  }
]

app.get('/api/tasks', (req, res) => {
  res.status(200).send(tasks);
});

app.get('/api/tasks/:id', (req, res) => {
    const id = Number(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.status(200).json(task);
});

app.post('/api/tasks', (req, res) => {
    const { title } = req.body;

    if (!title) {
        return res.status(400).json({
            message: "Title is required com."
        });
    }
    const description = req.body.description;
    if (!description) {
        return res.status(400).json({
            message: "Description is required"
        });
    }

    const newTask = {
        id: Date.now(),
        title: title,
        description: description,
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});



app.listen(5000, () => {
  console.log('Server is running on port 5000 in localhost');
});
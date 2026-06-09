const express = require('express');
const app = express();
const port = 3000;

app.use(express.json())

//in-memeory task list - no database yet

let tasks = [
    { id:1, title:'learn node.js', done: false },
    { id:2, title:'Build an API', done: false}
]

//GET all tasks
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

//get one task by id
app.get('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id))
    if (!task) return res.status(404).send('Task not found');
    res.json(task);
});

//POST create a new task
app.post('/tasks', (req, res) => {
    const { title } = req.body;
    if (!title) return res.status(400).send('Title is required')
    const newTask = {
        id: tasks.length + 1,
        title: title,
        done: false
    }
    tasks.push(newTask);
    res.status(201).json(newTask);
})

//PATCH - Mark a task as done
app.patch('/tasks/:id', (req, res) => {
    const task = tasks.find(t => t.id === parseInt(req.params.id))
    if (!task) return res.status(404).send('Task not found');
    task.done = true;
    res.json(task);
})

//DELETE - Remove a task
app.delete('/tasks/:id', (req, res) => {
    const taskIndex = tasks.findIndex(t => t.id === parseInt(req.params.id))
    if (taskIndex === -1) return res.status(404).send('Task not found');
    const deletedTask = tasks.splice(taskIndex, 1)[0];
    res.json(deletedTask);
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
// console.log("hello, node.js");
const express = require('express'); 
const app = express(); 
app.use(express.json()); //DAY 2
const PORT = 3000; 
//from here day 2
let tasks = [
    {
        id: 1,
        title: "Learn Express",
        completed: false
    },
    {
        id: 2,
        title: "Practice CRUD",
        completed: false
    },
    {
        id:3,
        title: "study",
        completed: false
    }
];
app.get('/', (req, res) => { 
    res.send('Hello World'); 
});
console.log("All routes loaded");
app.listen(PORT, () => { 
    console.log(`Server running at http://localhost:${PORT}`); 
});

app.get('/about', (req, res) => {
  res.json({ message: 'About page' });
});

app.get('/contact', (req, res) => {
  res.json({ email: 'test@example.com' });
});

app.get('/services', (req, res) => {
  res.json({ services: ['Web Dev', 'API Dev'] });
});

app.get("/tasks/:id", (req, res) => {                    //day2
    const id = parseInt(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.json(task);
});

app.post("/tasks", (req, res) => {              //day2
    const { title } = req.body;   
    if (!title) {
    return res.status(400).json({
        message: "Title is required"
    });
    }   
    const newTask = {
        id: tasks.length + 1,
        title: title,
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);           
});

app.put("/tasks/:id", (req, res) => {            //day2
    const id = parseInt(req.params.id);     
    const { title, completed } = req.body;  
    const task = tasks.find(task => task.id === id);
    if (!task) {
    return res.status(404).json({
        message: "Task not found"
    });
}     
    task.title = title;
    task.completed = completed;

    res.json(task);
});

app.delete("/tasks/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks.splice(index, 1);

    res.json({
        message: "Task deleted successfully"
    });

});

app.get("/tasks", (req, res) => {                //day 2
    res.json(tasks);
});

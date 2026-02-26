const express = require('express')
const cors = require('cors')
const db = require('./database')

const app = express()

app.use(cors())
app.use(express.json())

let tasks = []

app.get('/tasks', (req, res) => {
  res.json(tasks)
})

app.post('/tasks', (req, res) => {
  const task = {
    id: Date.now(),
    title: req.body.title,
    completed: false
  }
  tasks.push(task)
  res.json(task)
})

app.put('/tasks/:id', (req, res) => {
  const task = tasks.find(t => t.id == req.params.id)
  if (task) {
    task.completed = !task.completed
  }
  res.json(task)
})

app.delete('/tasks/:id', (req, res) => {
  tasks = tasks.filter(t => t.id != req.params.id)
  res.json({ message: 'Deleted' })
})

app.get('/zodiac', (req, res) => {
  db.all("SELECT * FROM zodiac", [], (err, rows) => {
    if (err) {
      res.status(500).json(err)
      return
    }
    res.json(rows)
  })
})

app.listen(5000, () => {
  console.log('Server running on port 5000')
})
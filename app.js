const express = require('express');

const app = express();
app.use(express.json());

let currentTask = {};

app.get('/', (req, res) => {
  res.send('agent-task-bridge is alive');
});

app.get('/task', (req, res) => {
  res.json(currentTask);
});

app.post('/task', (req, res) => {
  currentTask = req.body || {};
  res.json({ ok: true, task: currentTask });
});

app.listen(process.env.PORT || 3000, () => {
  console.log('agent-task-bridge started');
});

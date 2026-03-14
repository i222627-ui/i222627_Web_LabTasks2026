const express = require('express');
const task1 = require('./task1');
const task2 = require('./task2');
const task3 = require('./task3');
const task4 = require('./task4');
const task5 = require('./task5');
const task6 = require('./task6');
const task7 = require('./task7');

const app = express();
const port = 3000;

app.use(express.json());

task1(app);
task2(app);
task3(app);
task4(app);
task5(app);
task6(app);
task7(app);

app.get('/', (req, res) => {
  res.send('Lab 8 Express API is running');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});


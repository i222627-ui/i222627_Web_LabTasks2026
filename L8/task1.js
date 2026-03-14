module.exports = function task1(app) {
  let courses = [
    { id: 1, name: 'Data Structures', seats: 30 },
    { id: 2, name: 'Operating Systems', seats: 25 },
  ];

  app.get('/courses', (req, res) => {
    res.json(courses);
  });

  app.get('/courses/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const course = courses.find((c) => c.id === id);
    if (!course) {
      return res.status(404).send('Course not found');
    }
    res.json(course);
  });

  app.post('/courses', (req, res) => {
    const { id, name, seats } = req.body || {};
    if (id == null || !name || seats == null) {
      return res.status(400).send('Invalid request: id, name and seats are required');
    }
    const existing = courses.find((c) => c.id === id);
    if (existing) {
      return res.status(400).send('Course with this id already exists');
    }
    const newCourse = { id, name, seats };
    courses.push(newCourse);
    res.status(201).json(newCourse);
  });

  app.put('/courses/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const { seats } = req.body || {};
    const course = courses.find((c) => c.id === id);
    if (!course) {
      return res.status(404).send('Course not found');
    }
    if (seats == null) {
      return res.status(400).send('Seats value is required');
    }
    course.seats = seats;
    res.json(course);
  });

  app.delete('/courses/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    const index = courses.findIndex((c) => c.id === id);
    if (index === -1) {
      return res.status(404).send('Course not found');
    }
    const removed = courses.splice(index, 1)[0];
    res.json({ message: 'Course deleted', course: removed });
  });
};


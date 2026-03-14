module.exports = function task3(app) {
  let requestCount = 0;

  function countRequests(req, res, next) {
    requestCount += 1;
    next();
  }

  app.use(countRequests);

  app.get('/stats', (req, res) => {
    res.send(`Total API Requests: ${requestCount}`);
  });
};


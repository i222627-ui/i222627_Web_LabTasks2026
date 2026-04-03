module.exports = function task5(app) {
  function addRequestTime(req, res, next) {
    req.requestTime = new Date().toISOString();
    next();
  }

  app.use(addRequestTime);

  app.get('/request-time', (req, res) => {
    res.send(`This request was received at: ${req.requestTime}`);
  });
};


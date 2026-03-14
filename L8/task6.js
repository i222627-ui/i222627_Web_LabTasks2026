module.exports = function task6(app) {
  function animalTypeCheck(req, res, next) {
    const { animalType } = req.body || {};
    if (!animalType) {
      return next(new Error('Animal type is required'));
    }
    req.missionContext = req.missionContext || {};
    req.missionContext.animalType = animalType.toLowerCase();
    next();
  }

  function severityLevelCheck(req, res, next) {
    const { severity } = req.body || {};
    if (!severity) {
      return next(new Error('Severity level is required'));
    }
    req.missionContext = req.missionContext || {};
    req.missionContext.severity = severity.toLowerCase();
    next();
  }

  function resourceAvailabilityCheck(req, res, next) {
    req.missionContext = req.missionContext || {};
    const { severity } = req.missionContext;

    if (severity === 'severe') {
      req.missionContext.resources = 'limited';
    } else {
      req.missionContext.resources = 'sufficient';
    }
    next();
  }

  function missionOutcomeDetermination(req, res, next) {
    const ctx = req.missionContext || {};
    let outcome = 'success';

    if (ctx.resources === 'limited' && ctx.severity === 'severe') {
      outcome = 'delayed';
    }

    if (ctx.resources === 'none') {
      outcome = 'unsuccessful';
    }

    req.missionContext.outcome = outcome;
    next();
  }

  function errorHandler(err, req, res, next) {
    console.error(err.message);
    res.status(400).json({ error: err.message });
  }

  app.post(
    '/rescue-mission',
    animalTypeCheck,
    severityLevelCheck,
    resourceAvailabilityCheck,
    missionOutcomeDetermination,
    (req, res) => {
      res.json({
        message: 'Rescue mission processed',
        outcome: req.missionContext.outcome,
        details: req.missionContext,
      });
    }
  );

  app.use(errorHandler);
};


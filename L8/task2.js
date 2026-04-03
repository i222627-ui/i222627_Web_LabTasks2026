module.exports = function task2(app) {
  let astronauts = [
    { name: 'Ayesha Khan', specialization: 'Pilot', skillLevel: 'Advanced', assignedMission: null },
    { name: 'Omar Malik', specialization: 'Robotics Engineer', skillLevel: 'Intermediate', assignedMission: null },
    { name: 'Sara Ali', specialization: 'Medic', skillLevel: 'Advanced', assignedMission: null },
    { name: 'Bilal Ahmed', specialization: 'Engineer', skillLevel: 'Beginner', assignedMission: null },
  ];

  let missions = [];

  app.get('/astronauts', (req, res) => {
    res.json(astronauts);
  });

  function validateMission(req, res, next) {
    const { missionName, crew } = req.body || {};
    if (!missionName || !crew || !Array.isArray(crew)) {
      return res.status(400).send('400 Invalid Request: Required fields missing');
    }
    next();
  }

  function computeMissionCapabilityScore(crewMembers) {
    let score = 0;
    crewMembers.forEach((a) => {
      if (a.skillLevel === 'Advanced') score += 50;
      else if (a.skillLevel === 'Intermediate') score += 30;
      else if (a.skillLevel === 'Beginner') score += 10;
    });
    return score;
  }

  app.post('/missions', validateMission, (req, res) => {
    const { missionName, crew } = req.body;

    const existingMission = missions.find((m) => m.missionName === missionName);
    if (existingMission) {
      return res.status(400).send('Mission with this name already exists');
    }

    const selectedAstronauts = [];
    for (const crewName of crew) {
      const astronaut = astronauts.find((a) => a.name === crewName);
      if (!astronaut) {
        return res.status(400).send(`Astronaut ${crewName} does not exist`);
      }
      if (astronaut.assignedMission) {
        return res
          .status(400)
          .send(`Astronaut ${crewName} is already assigned to mission ${astronaut.assignedMission}`);
      }
      selectedAstronauts.push(astronaut);
    }

    const missionCapabilityScore = computeMissionCapabilityScore(selectedAstronauts);

    const newMission = {
      missionName,
      crew,
      missionCapabilityScore,
    };

    selectedAstronauts.forEach((a) => {
      a.assignedMission = missionName;
    });

    missions.push(newMission);
    res.status(201).json(newMission);
  });

  app.get('/missions/:missionName', (req, res) => {
    const missionName = req.params.missionName;
    const mission = missions.find((m) => m.missionName === missionName);
    if (!mission) {
      return res.status(404).send('Mission not found');
    }
    res.json(mission);
  });

  app.delete('/missions/:missionName', (req, res) => {
    const missionName = req.params.missionName;
    const index = missions.findIndex((m) => m.missionName === missionName);
    if (index === -1) {
      return res.status(404).send('Mission not found');
    }
    const removed = missions.splice(index, 1)[0];
    astronauts.forEach((a) => {
      if (a.assignedMission === missionName) {
        a.assignedMission = null;
      }
    });
    res.json({ message: `Mission "${missionName}" has been successfully cancelled.`, mission: removed });
  });
};


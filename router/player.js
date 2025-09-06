const {registerPlayer,
    getAPlayerByNumber,
    getAllPlayers,
    getSinglePlayer,
    updatePlayer,
    deletePlayer,
    getPlayerByName
} = require('../controller/playerController');
const router = require('express').Router();

router.post('/create-player', registerPlayer);
router.get('/players', getAllPlayers);
router.get('/players/:id', getSinglePlayer);
router.get('/players-number/:number', getAPlayerByNumber);
router.put('/players/:id', updatePlayer);
router.delete('/players/:id', deletePlayer);
router.get('/players-name/:name', getPlayerByName);

module.exports = router;
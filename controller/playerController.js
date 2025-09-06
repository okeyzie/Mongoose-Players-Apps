const playerModel = require('../models/players');

exports.registerPlayer = async (req, res) => {
    try {
        const { playerName, playerAge, playerNumber, playerCountry,playerPosition, playerTeam } = req.body;
        const playerCount = await playerModel.findOne({ playerNumber});
        if(playerCount >= 11){
            return res.status(400).json({
                message: 'Player limit reached'
            });

        }    const player = new playerModel({
                playerName:playerName,
                playerAge: playerAge,
                playerCountry: playerCountry,
                playerNumber: await playerNumber,
                playerPosition: playerPosition,
                playerTeam:playerTeam
        });
        await player.save();
        res.status(201).json({
            message:'Player registered successsfully',
            data: player
        })

    } catch (error) {
        res.status(500).json({
            status: 'internal server error'+error.message,
            // message: error.message
        });
    }
}


exports.getAllPlayers = async (req, res) => {
    try {
        const players = await playerModel.find();
        res.status(200).json({
            message: 'Players retrieved successfully',
            data: players
        });
    } catch (error) {
        res.status(500).json({
            status: 'internal server error' + error.message,
            message: error.message
        });
    }
}

exports.getSinglePlayer = async (req, res) => {
    try {
        const playerId = req.params.id;
        const player = await playerModel.findById(playerId);
        if (!player) {
            return res.status(404).json({
                message: 'Player not found'
            });
        }
        res.status(200).json({
            message: 'Player retrieved successfully',
            data: player
        });
    } catch (error) {
        res.status(500).json({
            status: 'internal server error' + error.message,
            message: error.message
        });
    }
}

exports.getAPlayerByNumber = async (req, res) => {
    try {
        const playerNumber = req.params.number;
        const player = await playerModel.findOne({ playerNumber });
        if (!player) {
            return res.status(404).json({
                message: 'Player not found'
            });
        }
        res.status(200).json({
            message: 'Player retrieved successfully',
            data: player
        });
    } catch (error) {
        res.status(500).json({
            status: 'internal server error' + error.message,
            message: error.message
        });
    }
}

exports.updatePlayer = async (req, res) => {
    try {
        const playerId = req.params.id;
        const updatedData = req.body;
        const player = await playerModel.findByIdAndUpdate(playerId, updatedData, { new: true });
        if (!player) {
            return res.status(404).json({
                message: 'Player not found'
            });
        }
        res.status(200).json({
            message: 'Player updated successfully',
            data: player
        });
    } catch (error) {
        res.status(500).json({
            status: 'internal server error' + error.message,
            message: error.message
        });
    }
}

exports.deletePlayer = async (req, res) => {
    try {
        const playerId = req.params.id;
        const player = await playerModel.findByIdAndDelete(playerId);
        if (!player) {
            return res.status(404).json({
                message: 'Player not found'
            });
        }
        res.status(200).json({
            message: 'Player deleted successfully',
            data: player
        });
    } catch (error) {
        res.status(500).json({
            status: 'internal server error' + error.message,
            message: error.message
        });
    }
}

exports.getPlayerByName = async (req, res) => {
    try {
        const playerName = req.params.name;
        const player = await playerModel.findOne({ playerName });
        if (!player) {
            return res.status(404).json({
                message: 'Player not found'
            });
        }
        res.status(200).json({
            message: 'Player retrieved successfully',
            data: player
        });
    } catch (error) {
        res.status(500).json({
            status: 'internal server error' + error.message,
            message: error.message
        });
    }
}

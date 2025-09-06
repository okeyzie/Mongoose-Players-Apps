const mongoose = require('mongoose');

const playerSChema = new mongoose.Schema({
    playerName: {
        type: String,
        required: true,
        trim: true
    },
    playerAge: {
        type: Number,
        required: true,
        trim: true
    },
    playerNumber: {
        type: Number,
        required: true,
        trim: true
    },
     playerCountry: {
        type: String,
        required: true,
        trim: true
    },
      playerPosition: {
        type: String,
        required: true,
        trim: true
    },
     playerTeam: {
        type: String,
        required: true,
        trim: true
    },
},
{
  timestamps: true
});

const playerModel = mongoose.model('Player', playerSChema);

module.exports = playerModel;

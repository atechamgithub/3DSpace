const mongoose = require('mongoose');

const modelSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  filePath: { type: String, required: true },
  cameraState: {
    position: { x: Number, y: Number, z: Number },
    rotation: { x: Number, y: Number, z: Number }
  }
}, { timestamps: true });

module.exports = mongoose.model('Model', modelSchema);

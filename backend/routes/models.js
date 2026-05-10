const express = require('express');
const multer = require('multer');
const path = require('path');
const Model = require('../models/Model');
const auth = require('../middleware/auth');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage,
  fileFilter: (req, file, cb) => {
    if (file.originalname.endsWith('.glb') || file.originalname.endsWith('.gltf')) {
      cb(null, true);
    } else {
      cb(new Error('Only .glb and .gltf files are allowed!'), false);
    }
  }
});

// Upload a model
router.post('/upload', auth, upload.single('modelFile'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const { name } = req.body;
    
    const newModel = new Model({
      userId: req.user.id,
      name: name || req.file.originalname,
      filePath: req.file.path,
      cameraState: {
        position: { x: 0, y: 0, z: 5 },
        rotation: { x: 0, y: 0, z: 0 }
      }
    });

    const savedModel = await newModel.save();
    res.status(201).json(savedModel);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Get user's models
router.get('/', auth, async (req, res) => {
  try {
    const models = await Model.find({ userId: req.user.id });
    res.json(models);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Update camera state
router.put('/:id/camera', auth, async (req, res) => {
  try {
    const { position, rotation } = req.body;
    
    const model = await Model.findOne({ _id: req.params.id, userId: req.user.id });
    
    if (!model) {
      return res.status(404).json({ message: 'Model not found' });
    }

    model.cameraState = { position, rotation };
    await model.save();
    
    res.json(model);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;

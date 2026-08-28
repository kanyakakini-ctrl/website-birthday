import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const dataFilePath = path.join(__dirname, 'data', 'birthday.json');

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Multer storage for image/asset uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadType = req.query.type === 'gift' ? 'gifts' : 'photos';
    const uploadDir = path.join(__dirname, '..', 'public', 'assets', uploadType);
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  }
});

const upload = multer({ storage });

// Helper to read configuration
function getBirthdayData() {
  try {
    if (fs.existsSync(dataFilePath)) {
      const raw = fs.readFileSync(dataFilePath, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error('Error reading birthday.json:', err);
  }
  return null;
}

// Helper to save configuration
function saveBirthdayData(data) {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error writing birthday.json:', err);
    return false;
  }
}

// GET /api/birthday - Get birthday config
app.get('/api/birthday', (req, res) => {
  const data = getBirthdayData();
  if (data) {
    res.json({ success: true, data });
  } else {
    res.status(404).json({ success: false, message: 'Birthday data not found' });
  }
});

// POST /api/birthday - Update birthday config
app.post('/api/birthday', (req, res) => {
  const updatedData = req.body;
  if (!updatedData || typeof updatedData !== 'object') {
    return res.status(400).json({ success: false, message: 'Invalid data format' });
  }

  const success = saveBirthdayData(updatedData);
  if (success) {
    res.json({ success: true, message: 'Birthday configuration updated successfully', data: updatedData });
  } else {
    res.status(500).json({ success: false, message: 'Failed to write configuration file' });
  }
});

// POST /api/upload - Upload photos or gift images
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' });
  }

  const subDir = req.query.type === 'gift' ? 'gifts' : 'photos';
  const fileUrl = `/assets/${subDir}/${req.file.filename}`;

  res.json({
    success: true,
    fileUrl,
    filename: req.file.filename,
    message: 'File uploaded successfully'
  });
});

// Serve static assets from public and dist
const publicDir = path.join(__dirname, '..', 'public');
const distDir = path.join(__dirname, '..', 'dist');

app.use(express.static(publicDir));
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🎂 Birthday Backend Server running on http://localhost:${PORT}`);
});

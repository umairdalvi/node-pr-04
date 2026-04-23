const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, next) => {
    next(null, 'uploads');
  },

  filename: (req, file, next) => {
    const uniqueFilename = file.fieldname + '-' + Date.now();
    const ext = path.extname(file.originalname);
    next(null, uniqueFilename + ext);
  }
});

const upload = multer({ storage });

module.exports = { upload };

const express = require('express');
const multer = require('multer');
const app = express();
const upload = multer();
app.post('/upload', upload.single('resume'), (req, res) => {
  console.log(req.file);
  res.json({ok: true});
});
app.listen(5001, () => console.log('started 5001'));

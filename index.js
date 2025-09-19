import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import multer from 'multer';

// Initial config and middlewares
dotenv.config();
const app = express();
const upload = multer({
    dest: 'uploads/',
});
app.use(cors());
app.use('/public', express.static(process.cwd() + '/public'));

app.get('/', function (req, res) {
  res.sendFile(process.cwd() + '/views/index.html');
});

// Routers
app.post('/api/fileanalyse', upload.single('upfile'), (req, res) => {
    const file = req.file;

    return res.json({
        name: file.originalname,
        type: file.mimetype,
        size: file.size,
    });
});


const port = process.env.PORT || 3000;
app.listen(port, function () {
  console.log('Your app is listening on port ' + port)
});

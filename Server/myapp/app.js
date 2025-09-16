const express = require('express');
const path = require('path');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const app = express();
const dotenv = require('dotenv');
dotenv.config();

app.use(cors({origin:'*'}));

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


app.use('/api',require('./routes/index'));

app.listen(4000,() => {
  console.log(`Server is running on port ${3000}`);
});

module.exports = app;

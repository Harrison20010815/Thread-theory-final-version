// server.js
const express = require('express');
const session = require('express-session');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Routes
const shopRouter = require('./routes/shop');
const adminRouter = require('./routes/admin');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(session({ secret: 'threadtheorysecret', resave: false, saveUninitialized: true }));

app.use('/', shopRouter);
app.use('/admin', adminRouter);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const express = require('express');
const router = express.Router();

// Home page
router.get('/', (req, res) => { res.render('index'); });
router.get('/shop', (req, res) => { res.render('shop'); });
router.get('/product/:id', (req, res) => { res.render('product', { id: req.params.id }); });
router.get('/cart', (req, res) => { res.render('cart'); });
router.get('/wishlist', (req, res) => { res.render('wishlist'); });
router.post('/cart/add', (req, res) => { res.redirect('/cart'); });
router.post('/subscribe', (req, res) => { res.redirect('/'); });
router.post('/wishlist/toggle', (req, res) => { res.redirect('back'); });
router.get('/thankyou', (req, res) => { res.render('thankyou'); });

module.exports = router;
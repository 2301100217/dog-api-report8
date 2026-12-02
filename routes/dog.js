
var express = require('express');
var router = express.Router();

router.get('/', async (req, res) => {
    try {
        const response = await fetch(
            'https://dog.ceo/api/breeds/image/random'
        );
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).send('API Error');
    }
});

module.exports = router;

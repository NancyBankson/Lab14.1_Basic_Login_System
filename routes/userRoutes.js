require("dotenv").config();
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/api/users/register', userController.createUser);
router.post('/api/users/login', userController.userLogin);

module.exports = router;
const express = require('express');

const { getAllUsers, getUserById, updateUserById, deleteUserById, createUser } = require('../controller/userController');

const router = express.Router();

router.get('/', getAllUsers);

router.get('/:id', getUserById);

router.put('/:id', updateUserById);

router.delete('/:id', deleteUserById);

router.post('/', createUser);

module.exports = router;


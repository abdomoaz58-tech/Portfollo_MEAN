const express = require('express');
const router = express.Router();

const {
  listMessages,
  createMessage,
  deleteMessage,
  markAsRead,
} = require('../controllers/contactController');

router.get('/', listMessages);
router.post('/', createMessage);
router.delete('/:id', deleteMessage);
router.patch('/:id/read', markAsRead);

module.exports = router;

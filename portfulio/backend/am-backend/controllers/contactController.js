const Message = require('../models/Message');
const mongoose = require('mongoose');

const isValidId = id => mongoose.Types.ObjectId.isValid(id);
const invalidId = res => res.status(400).json({ error: 'Invalid message ID format' });

exports.listMessages = async (_req, res, next) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (err) {
    next(err);
  }
};

exports.createMessage = async (req, res, next) => {
  try {
    const saved = await new Message(req.body).save();
    console.log('New Contact Message Received!');
    console.log(`From: ${saved.name} <${saved.email}>`);
    console.log(`Subject: ${saved.subject}`);
    res.status(201).json({ message: 'Message sent successfully!' });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const msg = Object.values(err.errors)[0]?.message ?? err.message;
      return res.status(400).json({ error: msg });
    }
    next(err);
  }
};

exports.deleteMessage = async (req, res, next) => {
  if (!isValidId(req.params.id)) return invalidId(res);
  try {
    const deleted = await Message.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Message not found' });
    res.json({ message: 'Message deleted', id: req.params.id });
  } catch (err) {
    next(err);
  }
};

exports.markAsRead = async (req, res, next) => {
  if (!isValidId(req.params.id)) return invalidId(res);
  try {
    const updated = await Message.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Message not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

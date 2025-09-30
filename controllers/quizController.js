// controllers/quizController.js
const Quiz = require('../models/Quiz');

exports.getAll = async (req, res) => {
  const { page = 1, limit = 20, search } = req.query;
  const query = {};
  if (search) query.title = { $regex: search, $options: 'i' };
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Quiz.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Quiz.countDocuments(query)
  ]);
  res.json({ success: true, data: items, meta: { total, page: Number(page), limit: Number(limit) } });
};

exports.getById = async (req, res) => {
  const item = await Quiz.findById(req.params.id);
  if (!item) return res.status(404).json({ success: false, message: 'Quiz not found' });
  res.json({ success: true, data: item });
};

exports.create = async (req, res) => {
  const created = await Quiz.create(req.body);
  res.status(201).json({ success: true, data: created });
};

exports.update = async (req, res) => {
  const updated = await Quiz.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ success: false, message: 'Quiz not found' });
  res.json({ success: true, data: updated });
};

exports.remove = async (req, res) => {
  const removed = await Quiz.findByIdAndDelete(req.params.id);
  if (!removed) return res.status(404).json({ success: false, message: 'Quiz not found' });
  res.json({ success: true, data: removed });
};

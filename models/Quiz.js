const mongoose = require('mongoose');

const OptionSchema = new mongoose.Schema({
  text: { type: String, required: true }
});

const QuestionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  options: { type: [OptionSchema], validate: v => v && v.length >= 2 },
  correctIndex: { type: Number, required: true } // index in options
});

const QuizSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  questions: { type: [QuestionSchema], default: [] },
  durationMinutes: Number
}, { timestamps: true });

module.exports = mongoose.model('Quiz', QuizSchema);

// seed/seed.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const connectDB = require('../config/db');
const Announcement = require('../models/Announcement');
const Quiz = require('../models/Quiz');

(async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    await Announcement.deleteMany({});
    await Quiz.deleteMany({});

    await Announcement.create([
      { title: 'Welcome', content: 'Welcome to the semester!', author: 'Admin' },
      { title: 'Holiday', content: 'School closed next Monday', author: 'Admin', tags: ['notice'] }
    ]);

    await Quiz.create([
      {
        title: 'Math Quiz 1',
        description: 'Basic algebra',
        questions: [
          { text: '2+2=?', options: [{text:'3'},{text:'4'}], correctIndex: 1 },
          { text: '5-2=?', options: [{text:'2'},{text:'3'}], correctIndex: 1 }
        ]
      }
    ]);

    console.log('Seeded DB');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();

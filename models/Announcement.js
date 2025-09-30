const mongoose = require("mongoose");

// models/Announcement.js
const AnnouncementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true },
    author: { type: String, default: "Admin" },
    tags: [{ type: String }],
    isPublished: { type: Boolean, default: true },
    image: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Announcement", AnnouncementSchema);

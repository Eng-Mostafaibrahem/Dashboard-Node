const Announcement = require("../models/Announcement");
const cloudinary = require("../config/cloudinary");

// GET /announcements?search=&page=&limit=
exports.getAll = async (req, res) => {
  const { page = 1, limit = 20, search } = req.query;
  const query = {};
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { content: { $regex: search, $options: "i" } },
    ];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Announcement.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Announcement.countDocuments(query),
  ]);
  res.json({
    success: true,
    data: items,
    meta: { total, page: Number(page), limit: Number(limit) },
  });
};

exports.getById = async (req, res) => {
  const item = await Announcement.findById(req.params.id);
  if (!item)
    return res
      .status(404)
      .json({ success: false, message: "Announcement not found" });
  res.json({ success: true, data: item });
};

exports.create = async (req, res) => {
  try {
    const data = req.body;

    // لو فيه صورة مرفوعة من الـ middleware، نحط الرابط في الحقل image
    if (req.file && req.file.path) {
      data.image = req.file.path;
    }
    const newItem = await Announcement.create(req.body);
    res.status(201).json({ success: true, data: newItem });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id);
    if (!announcement) {
      return res
        .status(404)
        .json({ success: false, message: "Announcement not found" });
    }

    const updateData = {};

    // تحديث النصوص لو موجودة
    if (req.body.title) updateData.title = req.body.title;
    if (req.body.content) updateData.content = req.body.content;
    if (req.body.author) updateData.author = req.body.author;
    if (req.body.tags) updateData.tags = req.body.tags;
    if (req.body.isPublished !== undefined)
      updateData.isPublished = req.body.isPublished;

    // تحديث الصورة لو تم رفعها
    if (req.file && req.file.path) {
      // حذف الصورة القديمة لو موجودة
      if (announcement.image) {
        const segments = announcement.image.split("/");
        const publicIdWithExtension = segments[segments.length - 1];
        const publicId = publicIdWithExtension.split(".")[0];
        await cloudinary.uploader.destroy(`announcements/${publicId}`);
      }
      updateData.image = req.file.path; // إضافة الرابط الجديد
    }

    // تحديث الـ document
    const updated = await Announcement.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.remove = async (req, res) => {
  const announcement = await Announcement.findById(req.params.id);

  if (!announcement)
    return res
      .status(404)
      .json({ success: false, message: "Announcement not found" });
  // لو فيه صورة مخزنة، نمسحها من Cloudinary
  if (announcement.image) {
    // نجيب الـ public_id من رابط Cloudinary
    const segments = announcement.image.split("/");
    const publicIdWithExtension = segments[segments.length - 1]; // مثال: image-123456.jpg
    const publicId = publicIdWithExtension.split(".")[0]; // نزلنا الامتداد
    await cloudinary.uploader.destroy(`announcements/${publicId}`);
  }

  await Announcement.deleteOne({ _id: req.params.id });

  res.json({ success: true, message: "Announcement removed successfully" });
};

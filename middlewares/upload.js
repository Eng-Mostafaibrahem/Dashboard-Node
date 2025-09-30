const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "announcements",
    allowed_formats: ["jpg", "jpeg", "png"],
  },
});

const upload = multer({ storage }).single("image");

const uploadImageMiddleware =
  (isRequired = true) =>
  (req, res, next) => {
    upload(req, res, function (err) {
      if (err) {
        return res.status(400).json({ success: false, message: err.message });
      }

      if (isRequired && !req.file) {
        return res
          .status(400)
          .json({ success: false, message: "Image is required" });
      }

      next();
    });
  };

module.exports = uploadImageMiddleware;

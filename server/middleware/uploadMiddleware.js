import multer from "multer";

// Allow pictures and videos only
const allowed = /^(image\/(jpeg|png|webp|gif)|video\/(mp4|webm|quicktime))$/;

const fileFilter = (req, file, cb) => {
  if (allowed.test(file.mimetype)) cb(null, true);
  else
    cb(
      new Error(
        "Only JPG, PNG, WEBP, GIF pictures or MP4, WEBM, MOV videos are allowed"
      )
    );
};

// The file is kept in memory and sent straight to Cloudinary
export const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100 MB
});
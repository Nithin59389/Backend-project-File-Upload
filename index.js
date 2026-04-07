const express = require("express");
const path = require("path");
const multer = require("multer");

const app = express();
const PORT = 8000;

const Storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "uploads")); // ✅ better path
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

// ✅ FIXED HERE
const upload = multer({ storage: Storage });

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
  return res.render("homepage");
});
// we can upload multiple floder that time we can create two name of inputs
app.post("/upload", upload.single("profileImage"), (req, res) => {
  console.log("FILE:", req.file);
  res.send("Upload success");
});

app.listen(PORT, () =>
  console.log(`Server started at http://localhost:${PORT}`)
);
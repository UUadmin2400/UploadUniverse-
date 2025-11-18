require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");

// ---------------------------------------------
// CONFIG
// ---------------------------------------------
const PORT = process.env.PORT || 2400;
const MONGO_URI = process.env.MONGO_URI;

// ---------------------------------------------
// APP INIT
// ---------------------------------------------
const app = express();
app.use(cors());
app.use(bodyParser.json());

// ---------------------------------------------
// DATABASE CONNECT
// ---------------------------------------------
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("🔥 MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Error:", err));

// ---------------------------------------------
// MODELS
// ---------------------------------------------
const UserSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  galaxy: { type: String, default: "GTK" },
  coins: { type: Number, default: 100 },
  dspLinks: Object,
  streamLinks: Object,
});

const User = mongoose.model("User", UserSchema);

// ---------------------------------------------
// ROUTES
// ---------------------------------------------
app.get("/api/status", (req, res) => {
  res.json({ online: true, message: "Backend OK" });
});

// user create
app.post("/api/user/create", async (req, res) => {
  const user = await User.create(req.body);
  res.json({ success: true, user });
});

// link DSPs (Apple, Spotify, YouTube, Audiomack)
app.post("/api/user/dsp", async (req, res) => {
  const { userId, dsp } = req.body;
  await User.findByIdAndUpdate(userId, { dspLinks: dsp });
  res.json({ success: true });
});

// link streamers (Kick, Twitch)
app.post("/api/user/streams", async (req, res) => {
  const { userId, stream } = req.body;
  await User.findByIdAndUpdate(userId, { streamLinks: stream });
  res.json({ success: true });
});

// travel GTK ↔ CGK
app.post("/api/travel", async (req, res) => {
  const { userId, destination } = req.body;
  await User.findByIdAndUpdate(userId, { galaxy: destination });
  res.json({ success: true });
});

// cashout
app.post("/api/cashout", async (req, res) => {
  res.json({ success: true, message: "Cashout submitted" });
});

// ---------------------------------------------
// START SERVER
// ---------------------------------------------
app.listen(PORT, () => {
  console.log(`🚀 Backend live at http://localhost:${PORT}`);
});

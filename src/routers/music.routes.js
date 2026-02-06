const express = require("express");
const {
  createMusic,
  createAlbum,
  getAllMusics,
  getAllAlbums,
  getAllAlbumsId,
} = require("../controllers/music.controller");
const { authArtist, authUser } = require("../middlewares/auth.middleware");
const multer = require("multer");
const musicRouter = express.Router();

const upload = multer({ storage: multer.memoryStorage() });
musicRouter.post("/upload", authArtist, upload.single("uri"), createMusic);
musicRouter.post("/album", authArtist, createAlbum);
musicRouter.get("/all-musics", authUser, getAllMusics);

musicRouter.get("/albums", getAllAlbums);
musicRouter.get("/albums/:albumId", getAllAlbumsId);

module.exports = musicRouter;

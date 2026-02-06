const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const jwt = require("jsonwebtoken");

const { uploadFile } = require("../services/storage.service");

const createMusic = async (req, res) => {
  const decoded = req.user;

  const { title } = req.body;
  const file = req.file;

  const result = await uploadFile(file.buffer.toString("base64"));

  const music = await musicModel.create({
    uri: result.url,
    title,
    artist: decoded.id,
  });
  res.status(201).json({
    message: "Music created successfully",
    music: {
      id: music._id,
      uri: music.uri,
      title: music.title,
      artist: music.artist,
    },
  });
};

const createAlbum = async (req, res) => {
  const decoded = req.user;

  const { title, musics } = req.body;

  const album = await albumModel.create({
    title,
    artist: decoded.id,
    musics: musics,
  });

  res.status(201).json({
    messsage: "Album created successfully",
    album: {
      id: album._id,
      title: album.title,
      artist: album.artist,
      musics: album.musics,
    },
  });
};

const getAllMusics = async (req, res) => {
  const musics = await musicModel.find().populate("artist", "username email");

  res.status(200).json({
    message: "Musics fetched successfully",
    musics,
  });
};

const getAllAlbums = async (req, res) => {
  const albums = await albumModel
    .find()
    .select("title artist")
    .populate("artist", "username email");

  res.status(200).json({
    message: "Albums fetched successfully",
    albums,
  });
};

const getAllAlbumsId = async (req, res) => {
  const albumId = req.params.albumId;
  const albums = await albumModel
    .findById(albumId)
    .populate("artist", "username email")
    .populate("musics");
  res.status(200).json({
    message: "Album fetched successfully",
    albums,
  });
};

module.exports = {
  createMusic,
  createAlbum,
  getAllMusics,
  getAllAlbums,
  getAllAlbumsId,
};

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const crypto = require("crypto");
global.crypto = crypto;

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://mongo:27017/notesdb")
.then(() => console.log("Mongo Connected"))
.catch(err => console.log(err));

const NoteSchema = new mongoose.Schema({
    title: String
});

const Note = mongoose.model("Note", NoteSchema);

app.get("/", (req, res) => {
    res.send("Backend Running");
});

app.get("/notes", async (req, res) => {
    const notes = await Note.find();
    res.json(notes);
});

app.post("/notes", async (req, res) => {
    const note = await Note.create({
        title: req.body.title
    });

    res.json(note);
});

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});

import mongoose from "mongoose";

const mangaSchema = new mongoose.Schema({
    id: {type: String, required: true},
    title: {type: String, required: true},
    author: {type: String, required: true},
    genres: {type: String, required: true},
    year: {type: Number}
}, { versionKey: false });

const manga = mongoose.model('mangas', mangaSchema);
export default manga;
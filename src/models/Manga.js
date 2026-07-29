import mongoose from "mongoose";
import { autorSchema } from "./Autor.js";

const mangaSchema = new mongoose.Schema({
    title: {type: String, required: true},
    autor: autorSchema,
    genres: {type: String, required: true},
    year: {type: Number}
}, { versionKey: false });

const manga = mongoose.model('mangas', mangaSchema);
export default manga;
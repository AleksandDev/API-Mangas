import manga from "../models/Manga";

class MangaController {
    static async listarMangas(req, res) {
        const listaMangas = await manga.find({});
        res.status(200).json(listaMangas)
}}

export default MangaController
import express from 'express';
import MangaController from '../controllers/mangaController.js';

const routes = express.Router();

routes.get('/mangas', MangaController.listarMangas);
routes.get('/mangas/:id', MangaController.listarMangaPorId);
routes.post('/mangas', MangaController.cadastrarManga);
routes.put('/mangas/:id', MangaController.atualizarMangaPorId);
routes.delete('/mangas/:id', MangaController.deletarManga);

export default routes;
import express from 'express';
import MangaController from '../controllers/mangaController';

const routes = express.Router();

routes.get('/mangas', MangaController.listarMangas)

export default routes;
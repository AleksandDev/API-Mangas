import express from 'express';
import mangas from './mangasRoutes.js';
import autores from './autoresRoutes.js';

const routes = (app) => {
    app.route('/').get((req, res) =>
    res.status(200).send('API de Mangás'));
    app.use(express.json(), mangas);
    app.use(express.json(), autores);
}

export default routes;
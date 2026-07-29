import express from 'express';
import autor from "../models/Autor.js";

const router = express.Router();

router.get('/autores', AutorController.listarAutores);
router.get('/autores/:id', AutorController.listarAutoresPorId);
router.post('/autores', AutorController.cadastrarAutor);
router.put('/autores/:id', AutorController.atualizarAutorPorId);
router.delete('/autores/:id', AutorController.deletarAutor);

export default router;
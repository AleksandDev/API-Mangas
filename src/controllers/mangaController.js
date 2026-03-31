import express from 'express';
import manga from "../models/Manga.js";

class MangaController {
    static async listarMangas(req, res) {
        try {
            const listaMangas = await manga.find({});
            res.status(200).json(listaMangas);
        } catch (erro) {
            res.status(500).json({ erro: 'Erro ao listar mangás', details: erro.message });
        }
};


    static async listarMangaPorId(req, res) {
        try {
            const id = req.params.id;
            const mangaEncontrado = await manga.findById(id);
            res.status(200).json(mangaEncontrado);
        } catch (erro) {
            res.status(500).json({ erro: 'Erro ao listar mangá', details: erro.message });
        }
};


    static async cadastrarManga(req, res) {
        try {
            const novoManga = await manga.create(req.body);
            res.status(201).json({message:'Mangá adicionado com sucesso', manga: novoManga});
        } catch (erro) {
            res.status(500).json({ erro: 'Erro ao cadastrar mangá', details: erro.message });
        }
};


    static async listarMangaPorId(req, res) {
        const index = buscaManga(req.params.id)
        res.status(200).json(manga[index])
};


    static async atualizarManga(req, res) {
        const index = buscaManga(req.params.id)
        manga[index] = req.body
        res.status(200).json(manga[index])
};


    static async atualizarMangaPorId(req, res) {
        try {
            const id = req.params.id;
            await manga.findByIdAndUpdate(id, req.body, { new: true });
            res.status(200).json({ message: 'Mangá atualizado com sucesso' });
        } catch (erro) {
            res.status(500).json({ erro: 'Erro ao atualizar mangá', details: erro.message });
        }
};


    static async deletarManga(req, res) {
        try {
            const id = req.params.id;
            await manga.findByIdAndDelete(id);
            res.status(200).send({ message: 'Mangá deletado com sucesso' })
        } catch (erro) {
            res.status(500).json({ erro: 'Erro ao deletar mangá', details: erro.message });
        }
}}

export default MangaController
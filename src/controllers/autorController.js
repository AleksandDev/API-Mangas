import express from 'express';
import { autor}  from "../models/Autor.js";

class AutorController {
    static async listarAutores(req, res) {
        try {
            const listaAutores = await autor.find({});
            res.status(200).json(listaAutores);
        } catch (erro) {
            res.status(500).json({ erro: 'Erro ao listar autores', details: erro.message });
        }
};



    static async listarAutoresPorId(req, res) {
        try {
            const id = req.params.id;
            const autorEncontrado = await autor.findById(id);
            res.status(200).json(autorEncontrado);
        } catch (erro) {
            res.status(500).json({ erro: 'Erro ao listar autor', details: erro.message });
        }
};



    static async cadastrarAutor(req, res) {
        try {
            const novoAutor = await autor.create(req.body);
            res.status(201).json({message:'Autor adicionado com sucesso', autor: novoAutor});
        } catch (erro) {
            res.status(500).json({ erro: 'Erro ao cadastrar autor', details: erro.message });
        }
};



    static async listarAutoresPorId(req, res) {
        const index = buscaAutor(req.params.id)
        res.status(200).json(autor[index])
};



    static async atualizarAutor(req, res) {
        const index = buscaAutor(req.params.id)
        autor[index] = req.body
        res.status(200).json(autor[index])
};



    static async atualizarAutorPorId(req, res) {
        try {
            const id = req.params.id;
            await autor.findByIdAndUpdate(id, req.body, { new: true });
            res.status(200).json({ message: 'Autor atualizado com sucesso' });
        } catch (erro) {
            res.status(500).json({ erro: 'Erro ao atualizar autor', details: erro.message });
        }
};



    static async deletarAutor(req, res) {
        try {
            const id = req.params.id;
            await autor.findByIdAndDelete(id);
            res.status(200).send({ message: 'Autor deletado com sucesso' })
        } catch (erro) {
            res.status(500).json({ erro: 'Erro ao deletar autor', details: erro.message });
        }
}}

export default AutorController
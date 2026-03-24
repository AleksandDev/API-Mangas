import express from 'express'
import connectDB from './config/dbConnect.js'
import mangas from './models/Manga.js'

const conexao = await connectDB()

conexao.on('error', (erro) => {
    console.error('Erro na conexão com o banco de dados: ' + erro)
})
conexao.once('open', () => {
    console.log('Conexão com o banco feita com sucesso')
})

const app = express()

// O middleware express.json() é usado para analisar o corpo das requisições HTTP que têm um payload JSON. Ele converte o JSON recebido em um objeto JavaScript acessível através de req.body. Isso é útil para lidar com dados enviados em requisições POST, PUT ou PATCH, onde o cliente envia informações no formato JSON.
app.use(express.json())

app.get('/', (req, res) => {
    res.send('API de Mangás')
})

app.get('/personagens', (req, res) => {
    res.json(lista)
})

app.get('/personagens/:id', (req, res) => {
    const id = parseInt(req.params.id)
    if (id >= 0 && id < lista.length) {
        res.json(lista[id])
    } else {
        res.status(404).json({ error: 'Personagem não encontrado' })
    }
})

app.use(express.json())

app.get('/personagens/:id/add', (req, res) => {
    const novoPersonagem = req.body.nome
    if (novoPersonagem) {
        lista.push(novoPersonagem)
        res.json({ message: 'Personagem adicionado com sucesso', personagem: novoPersonagem })
    } else {
        res.status(400).json({ error: 'Nome do personagem é obrigatório' })
    }
})

// qualquer requisição que tenho o objeto compatível com o body vai passar pelo middleware express.json() e vai ser possível acessar o conteúdo do body através de req.body, sendo ele convertido para um objeto JavaScript. Se a requisição não tiver um body ou se o body não for um JSON válido, req.body será undefined ou resultará em um erro, dependendo do caso.
app.post('/mangas', (req, res) => {
    mangas.push(req.body.nome)
    res.status(201).send({ message: 'Mangá adicionado com sucesso', manga: req.body.nome })
})

app.get('/mangas/:id', (req, res) => {
    const index = buscaManga(req.params.id)
    res.status(200).json(mangas[index])
})

app.put('/mangas/:id', (req, res) => {
    const index = buscaManga(req.params.id)
    mangas[index].titulo = req.body.title
    mangas[index].autor = req.body.author
    mangas[index].ano = req.body.year
    mangas[index].genero = req.body.genres
    res.status(200).json(mangas)
})

app.delete('/mangas/:id', (req, res) => {
    const index = buscaManga(req.params.id)
    mangas.splice(index, 1)
    res.status(200).send({ message: 'Mangá deletado com sucesso' })
})

export default app
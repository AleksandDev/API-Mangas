import express from 'express'
import connectDB from './config/dbConnect.js'
import routes from './routes/index.js'

const app = express()

app.use(express.json())
routes(app)

connectDB()
    .then((conexao) => {
        conexao.on('error', (erro) => {
            console.error('Erro na conexão com o banco de dados:', erro.message)
        })

        conexao.once('open', () => {
            console.log('Conexão com o banco feita com sucesso')
        })
    })
    .catch((erro) => {
        console.error('Falha ao conectar com o banco de dados:', erro.message)
    })

export default app
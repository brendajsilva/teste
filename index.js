require('dotenv').config()

const express = require('express')
const app = express()
const cors = require('cors')

const conn = require('./db/conn')

const clienteController = require('./controller/cliente.controller')
const pedidoController = require('./controller/pedido.controller')
const pratoController = require('./controller/prato.controller')

const authController = require('./controller/auth.controller')
const authMiddleware = require('./middleware/auth.middleware')

// ------------------------- CONFIG SERVIDOR -------------------------
const PORT = process.env.PORT || 3000
const HOST = process.env.HOST || '0.0.0.0'
const isProduction = process.env.NODE_ENV === 'production'
// ------------------------------------------------------------------


// -------------------------- MIDDLEWARE -----------------------------
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cors())
// ------------------------------------------------------------------


// -------------------------- ROTAS PÚBLICAS -------------------------
app.post('/cliente', clienteController.cadastrar)
app.post('/login', authController.login)

app.get('/', (req, res) => {
    res.status(200).json({ message: "Aplicação rodando!" })
})
// ------------------------------------------------------------------


// -------------------------- ROTAS PRIVADAS -------------------------
app.use(authMiddleware)

app.post('/prato', pratoController.cadastrar)

app.post('/pedido', pedidoController.cadastrar)
app.get('/pedido', pedidoController.listar)
app.delete('/pedido/:id', pedidoController.apagar)
app.put('/pedido/:id', pedidoController.atualizar)
// ------------------------------------------------------------------


// ---------------------- INICIALIZAÇÃO DO SERVIDOR ------------------
async function startServer() {
    try {
        if (!isProduction) {
            // Em desenvolvimento: facilitar a vida
            await conn.sync({ alter: true })
            console.log('Banco sincronizado (dev) com { alter: true }')
        } else {
            // Em produção: apenas autenticar, nada de alterar tabelas
            await conn.authenticate()
            console.log('Banco autenticado (produção)')
        }

        app.listen(PORT, HOST, () => {
            console.log(`Servidor rodando em http://${HOST}:${PORT}`)
        })

    } catch (err) {
        console.error('Erro ao conectar ao banco ou iniciar servidor:', err)
        process.exit(1) // Railway precisa disso para detectar falha
    }
}

startServer()
// ------------------------------------------------------------------

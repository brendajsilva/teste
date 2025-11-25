const jwt = require('jsonwebtoken')
const SEGREDO = process.env.JWT_SECRET || "minha_chave_super_secreta_do_sistema"

function gerarToken(payload){
    return jwt.sign(payload, SEGREDO, { expiresIn: '3h'})
}

function verificarToken(token){
    try{
        return jwt.verify(token,SEGREDO)
    }catch(err){
        console.error('Erro ao verificar o token')
        return null
    }
}

module.exports = { gerarToken, verificarToken }

const { Pool } = require('pg')
const path = require('path')
const fs = require('fs')

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
})

pool.on('error', (err) => {
    console.error('Erro inesperado no cliente PostgreSQL:', err)
})

const initDb = async () => {
    try {
        const schemaPath = path.join(__dirname, '../../../database/schema.sql')
        
        if (!fs.existsSync(schemaPath)) {
            throw new Error(`Arquivo schema.sql não encontrado em: ${schemaPath}`)
        }

        const schemaSql = fs.readFileSync(schemaPath, 'utf8')
        await pool.query(schemaSql)
        console.log('Banco de dados PostgreSQL (Neon) conectado e tabelas prontas!')
    } catch (error) {
        console.error('Erro ao inicializar o banco de dados:', error)
        process.exit(1)
    }
}

module.exports = {
    pool,
    initDb
}
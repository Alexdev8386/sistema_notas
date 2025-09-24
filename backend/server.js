const { Sequelize, DataTypes } = require('sequelize')
const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: 'notas.db'
})

const Nota = sequelize.define('Nota', {
  contenido: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  fecha_creacion: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  timestamps: false
})

sequelize.sync()

app.get('/notas', async (req, res) => {
  const notas = await Nota.findAll({ order: [['id', 'DESC']] })
  res.json(notas)
})

app.post('/notas', async (req, res) => {
  const { contenido, fecha_creacion } = req.body
  if (!contenido || !fecha_creacion) {
    return res.status(400).json({ error: 'Contenido y fecha requeridos' })
  }
  const nota = await Nota.create({ contenido, fecha_creacion })
  res.json(nota)
})

app.delete('/notas/:id', async (req, res) => {
  const { id } = req.params
  const deleted = await Nota.destroy({ where: { id } })
  res.json({ deleted })
})

app.listen(PORT, () => {
  console.log(`Backend escuchando en http://localhost:${PORT}`)
})

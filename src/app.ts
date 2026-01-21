
import express from 'express'
import bodyParser from 'body-parser'
import { documentRouter } from './routes/documentRoutes'

const app = express()
app.use(bodyParser.json())
app.use('/api', documentRouter)

export default app

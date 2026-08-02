import cors from 'cors'
import type { Express } from 'express'
import express from 'express'
import morgan from 'morgan'

const app: Express = express()

app.use(cors())
app.use(morgan('tiny'))

app.use(express.json())

app.get('/health', async (req, res): Promise<void> => {
  res.status(200).json({ status: 'OK' })
})

export default app

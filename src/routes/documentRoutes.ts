
import { Router } from 'express'
import { createStructure } from '../services/structureService'
import { createDataContract } from '../services/dataContractService'
import { uploadTemplate } from '../services/templateService'
import { publish } from '../services/publishService'
import { generate } from '../services/generateService'
import { runMonthlyBatch } from '../jobs/monthlyBatchJob'

export const documentRouter = Router()

documentRouter.post('/structure', (req, res) => {
  res.json(createStructure(req.body.documentId, req.body.sections))
})

documentRouter.post('/contract', (req, res) => {
  res.json(createDataContract(req.body.documentId, req.body.schema))
})

documentRouter.post('/template', (req, res) => {
  res.json(uploadTemplate(req.body.documentId, req.body.html))
})

documentRouter.post('/publish', (req, res) => {
  res.json(publish(req.body.documentId))
})

documentRouter.post('/generate', (req, res) => {
  res.json(generate(req.body.documentId, req.body.data))
})

documentRouter.post('/run-batch', (req, res) => {
  runMonthlyBatch(req.body.documentId)
  res.json({ status: 'Batch started' })
})

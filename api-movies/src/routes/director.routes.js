import { Router } from 'express'
import { getAll, getById, create, update, remove } from '../controllers/director.controller.js'

const directorsRouter = Router()

directorsRouter.get('/', getAll)
directorsRouter.get('/:id', getById)
directorsRouter.post('/', create)
directorsRouter.put('/:id', update)
directorsRouter.delete('/:id', remove)

export default directorsRouter
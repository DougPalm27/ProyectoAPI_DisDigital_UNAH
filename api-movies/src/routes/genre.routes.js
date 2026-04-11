import { Router } from 'express'
import { getAll, getById, create, update, remove } from '../controllers/genre.controller.js'
import { isAuth } from '../middlewares/isAuth.js'

const genresRouter = Router()

// rutas hijas
genresRouter.get('/', getAll)
genresRouter.get('/:id', getById)
genresRouter.post('/', create)
genresRouter.put('/:id', update)
genresRouter.delete('/:id', remove)

export default genresRouter
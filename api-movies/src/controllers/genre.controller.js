import Genre from '../service/genre.js'
import { validateGenreSchema, validatePartialGenreSchema } from '../schemas/genre.schema.js'

export const getAll = async (req, res) => {
  const data = await Genre.getAll()

  res.json({
    status: 'success',
    data
  })
}

export const getById = async (req, res) => {
  const { id } = req.params

  const genre = await Genre.getById(id)

  if (!genre) {
    return res.status(404).json({
      status: 'error',
      message: 'No encontrado'
    })
  }

  res.json({
    status: 'success',
    data: genre
  })
}

export const create = async (req, res) => {
  try {

    const { success, data, error, errors } = validateGenreSchema(req.body)

    if (!success) {
      return res.status(400).json({
        status: 'error',
        message: 'Datos inválidos',
        errors: errors?.error?.issues || JSON.parse(error.message)
      })
    }

    const result = await Genre.create(data)

    res.status(201).json({
      status: 'success',
      message: 'Género creado',
      data: result
    })

  } catch (e) {

    if (e.message === 'El género ya existe') {
      return res.status(409).json({
        status: 'error',
        message: e.message
      })
    }

    console.log(e)

    res.status(500).json({
      status: 'error',
      message: 'Error al crear'
    })
  }
}

export const update = async (req, res) => {
  try {

    const { id } = req.params

    const { success, data, error, errors } = validatePartialGenreSchema(req.body)

    if (!success) {
      return res.status(400).json({
        status: 'error',
        message: 'Datos inválidos',
        errors: errors?.error?.issues || JSON.parse(error.message)
      })
    }

    const result = await Genre.update(id, data)

    res.json({
      status: 'success',
      message: 'Género actualizado',
      data: result
    })

  } catch (e) {

    if (e.message === 'El género no existe') {
      return res.status(404).json({
        status: 'error',
        message: e.message
      })
    }

    console.log(e)

    res.status(500).json({
      status: 'error',
      message: 'Error al actualizar'
    })
  }
}

export const remove = async (req, res) => {
  try {
    const { id } = req.params

    const result = await Genre.delete(id)

    res.json({
      status: 'success',
      message: 'Género eliminado',
      data: result
    })

  } catch (e) {

    if (e.message === 'El género no existe') {
      return res.status(404).json({
        status: 'error',
        message: e.message
      })
    }

    console.log(e)

    res.status(500).json({
      status: 'error',
      message: 'Error al eliminar'
    })
  }
}
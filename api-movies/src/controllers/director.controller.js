import Director from '../service/director.js'
import { validateDirectorSchema, validatePartialDirectorSchema } from '../schemas/director.schema.js'

export const getAll = async (req, res) => {
  const data = await Director.getAll()

  res.json({
    status: 'success',
    data
  })
}

export const getById = async (req, res) => {
  const { id } = req.params

  const director = await Director.getById(id)

  if (!director) {
    return res.status(404).json({
      status: 'error',
      message: 'No encontrado'
    })
  }

  res.json({
    status: 'success',
    data: director
  })
}

export const create = async (req, res) => {
  try {

    const { success, data, error, errors } = validateDirectorSchema(req.body)

    if (!success) {
      return res.status(400).json({
        status: 'error',
        message: 'Datos inválidos',
        errors: errors?.error?.issues || JSON.parse(error.message)
      })
    }

    const result = await Director.create(data)

    res.status(201).json({
      status: 'success',
      message: 'Director creado',
      data: result
    })

  } catch (e) {

    if (e.message === 'El director ya existe') {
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

    const { success, data, error, errors } = validatePartialDirectorSchema(req.body)

    if (!success) {
      return res.status(400).json({
        status: 'error',
        message: 'Datos inválidos',
        errors: errors?.error?.issues || JSON.parse(error.message)
      })
    }

    const result = await Director.update(id, data)

    res.json({
      status: 'success',
      message: 'Director actualizado',
      data: result
    })

  } catch (e) {

    if (e.message === 'El director no existe') {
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

    const result = await Director.delete(id)

    res.json({
      status: 'success',
      message: 'Director eliminado',
      data: result
    })

  } catch (e) {

    if (e.message === 'El director no existe') {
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
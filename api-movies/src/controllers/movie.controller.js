import Movie from "../service/movie.js";
import {
  validateMovieSchema,
  validatePartialMovieSchema,
} from "../schemas/movie.schema.js";

export const getAll = async (req, res) => {
  const { query } = req; // server

  //TODO: capturar los errores que puedan venir de la bbdd
  const dataFilter = {};

  if (query.genre) dataFilter.genre = query.genre;
  if (query.director) dataFilter.director = query.director;
  if (query.year) dataFilter.year = query.year;

  //consulta a la bbdd (service/model)
  try {
    const filtered_movies = await Movie.getAll(dataFilter);

    if (!filtered_movies) {
      res.json({
        message: "Obtener todas las peliculas",
        data: [],
      }); //server
    }

    const newList = filtered_movies.map((movie) => {
      return {
        ...movie,
        genres: movie.genres.split(", "),
        directors: movie.directors.split(", "),
      };
    }); // [{}]

    // filtered_movies.forEach((movie) => {
    //     movie.genres = movie.genres.split(', ')
    //     movie.directors = movie.directors.split(', ')
    // })

    res.json({
      message: "Obtener todas las peliculas",
      data: newList,
    }); //server
  } catch (e) {
    return res.status(500).json({
      message: "Error al consultar la base de datos: " + e.message,
      data: null,
    });
  }
};

export const getById = async (req, res) => {
  const { id } = req.params;

  // if (isNaN(id) || id < 0) {
  //     return res.status(400).json({
  //         message: 'el parametro debe ser un numero'
  //     })
  // }

  //consultar la bbdd
  // const movie = MOVIES.find((movie) => {
  //     return movie.id === id
  // })

  //desde el servicio
  try {
    const [movie] = await Movie.find(id);

    if (!movie) {
      res.status(404).json({
        message: "pelicula no encontrada",
        data: null,
      });
    }

    res.json({
      message: "Obtener una pelicula por su id",
      data: movie,
    });
  } catch {
    res.status(500).json({
      message: "Error en el server",
      data: null,
    });
  }
};

export const create = async (req, res) => {
  try {
    const { success, data, error, errors } = validateMovieSchema(req.body);

    if (!success) {
      return res.status(400).json({
        status: "error",
        message: "verifique la información enviada",
        errors: errors?.error?.issues || JSON.parse(error.message),
      });
    }

    const newMovie = await Movie.create(data);

    return res.status(201).json({
      status: "success",
      message: "Pelicula creada correctamente",
      data: newMovie,
    });
  } catch (e) {
    //  ERROR DE DUPLICADO
    if (e.message === "La película ya existe") {
      return res.status(409).json({
        status: "error",
        message: e.message,
      });
    }

    console.log(e);

    return res.status(500).json({
      status: "error",
      message: "Error al crear la película",
    });
  }
};
export const update = async (req, res) => {
  try {
    const { id } = req.params;

    const { success, data, error, errors } = validateMovieSchema(req.body);

    if (!success) {
      return res.status(400).json({
        status: "error",
        message: "verifique la información enviada",
        errors: errors?.error?.issues || JSON.parse(error.message),
      });
    }

    const result = await Movie.update(id, data);

    return res.json({
      status: "success",
      message: "Película actualizada",
      data: result,
    });
  } catch (e) {
    if (e.message === "La película no existe") {
      return res.status(404).json({
        status: "error",
        message: e.message,
      });
    }

    console.log(e);

    return res.status(500).json({
      status: "error",
      message: "Error al actualizar la película",
    });
  }
};

export const deleteMovie = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await Movie.delete(id);

    return res.json({
      status: "success",
      message: "Película eliminada correctamente",
      data: result,
    });
  } catch (e) {
    if (e.message === "La película no existe") {
      return res.status(404).json({
        status: "error",
        message: e.message,
      });
    }

    console.log(e);

    return res.status(500).json({
      status: "error",
      message: "Error al eliminar la película",
    });
  }
};

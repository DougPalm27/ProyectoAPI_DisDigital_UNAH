import MOVIES from "../data/movies.json" with { type: "json" };
import { v4 as uuidv4 } from "uuid";
import { pool } from "../config/db.js";
export default class Movie {
  static getAll = async ({ genre, director, year } = {}) => {
    const [rows] = await pool.query(`SELECT 
                                    m.id, 
                                    m.title, 
                                    m.release_year,
                                    m.synopsis,
                                    GROUP_CONCAT(DISTINCT g.name SEPARATOR ', ') AS genres,
                                    GROUP_CONCAT(DISTINCT d.full_name SEPARATOR ', ') AS directors
                                FROM movies m
                                LEFT JOIN movie_genres mg ON m.id = mg.movie_id
                                LEFT JOIN genres g ON mg.genre_id = g.id
                                LEFT JOIN movie_directors md ON m.id = md.movie_id
                                LEFT JOIN directors d ON md.director_id = d.id
                                GROUP BY m.id;`);

    //conectarse a la base de datos
    //hacer la consutla (query)
    // retornar los resultados

    //concatenar con un where
    if (genre) {
      //throw -> genera un error generico
      // throw Error('user not found')

      return MOVIES.filter((movie) => {
        return movie.genre.some((g) => {
          return g.toLowerCase() === genre.toLowerCase();
        });
      });
    }
    //select *from
    return rows;
  };

  static find = async (id) => {
    const [rows] = await pool.query(
      `SELECT 
                                    m.id, 
                                    m.title, 
                                    m.release_year,
                                    m.synopsis,
                                    GROUP_CONCAT(DISTINCT g.name SEPARATOR ', ') AS genres,
                                    GROUP_CONCAT(DISTINCT d.full_name SEPARATOR ', ') AS directors
                                FROM movies m
                                LEFT JOIN movie_genres mg ON m.id = mg.movie_id
                                LEFT JOIN genres g ON mg.genre_id = g.id
                                LEFT JOIN movie_directors md ON m.id = md.movie_id
                                LEFT JOIN directors d ON md.director_id = d.id
                                where m.id = :id
                                GROUP BY m.id;`,
      { id },
    ); //bind param

    return rows;
  };

  static async create(data) {
    const conn = await pool.getConnection();

    try {
      await conn.beginTransaction();

      const { title, release_year, synopsis, poster_url, directors, genres } =
        data;
        

      //  1. VALIDAR SI YA EXISTE
      const [existing] = await conn.query(
        `SELECT id FROM movies WHERE title = ?`,
        [title],
      );

      if (existing.length > 0) {
        throw new Error("La película ya existe");
      }

      //  2. INSERTAR MOVIE
      const [movieResult] = await conn.query(
        `INSERT INTO movies (title, release_year, synopsis, poster_url)
             VALUES (?, ?, ?, ?)`,
        [title, release_year, synopsis, poster_url],
      );

      const movieId = movieResult.insertId;

      //  3. INSERTAR DIRECTORES
      for (const directorId of directors) {
        await conn.query(
          `INSERT INTO movie_directors (movie_id, director_id)
                 VALUES (?, ?)`,
          [movieId, directorId],
        );
      }

      //  4. INSERTAR GÉNEROS
      for (const genreId of genres) {
        await conn.query(
          `INSERT INTO movie_genres (movie_id, genre_id)
                 VALUES (?, ?)`,
          [movieId, genreId],
        );
      }

      await conn.commit();

      return { id: movieId };
    } catch (e) {
      await conn.rollback();
      throw e;
    } finally {
      conn.release();
    }
  }

  static async update(id, data) {
    const conn = await pool.getConnection();

    try {
      await conn.beginTransaction();

      const { title, release_year, synopsis, poster_url, directors, genres } =
        data;

      // 🔍 1. Validar que la película exista
      const [existing] = await conn.query(
        `SELECT id FROM movies WHERE id = ?`,
        [id],
      );

      if (existing.length === 0) {
        throw new Error("La película no existe");
      }

      //  2. Actualizar movie
      await conn.query(
        `UPDATE movies 
             SET title = ?, release_year = ?, synopsis = ?, poster_url = ?
             WHERE id = ?`,
        [title, release_year, synopsis, poster_url, id],
      );

      //  3. Borrar relaciones actuales
      await conn.query(`DELETE FROM movie_directors WHERE movie_id = ?`, [id]);
      await conn.query(`DELETE FROM movie_genres WHERE movie_id = ?`, [id]);

      // 4. Insertar nuevos directores
      for (const directorId of directors) {
        await conn.query(
          `INSERT INTO movie_directors (movie_id, director_id)
                 VALUES (?, ?)`,
          [id, directorId],
        );
      }

      // 5. Insertar nuevos géneros
      for (const genreId of genres) {
        await conn.query(
          `INSERT INTO movie_genres (movie_id, genre_id)
                 VALUES (?, ?)`,
          [id, genreId],
        );
      }

      await conn.commit();

      return { updated: true };
    } catch (e) {
      await conn.rollback();
      throw e;
    } finally {
      conn.release();
    }
  }

  static async delete(id) {
    const conn = await pool.getConnection();

    try {
      await conn.beginTransaction();

      // 1. Validar que exista
      const [existing] = await conn.query(
        `SELECT id FROM movies WHERE id = ?`,
        [id],
      );

      if (existing.length === 0) {
        throw new Error("La película no existe");
      }

      // 2. Eliminar relaciones primero
      await conn.query(`DELETE FROM movie_directors WHERE movie_id = ?`, [id]);

      await conn.query(`DELETE FROM movie_genres WHERE movie_id = ?`, [id]);

      // 3. Eliminar película
      await conn.query(`DELETE FROM movies WHERE id = ?`, [id]);

      await conn.commit();

      return { deleted: true };
    } catch (e) {
      await conn.rollback();
      throw e;
    } finally {
      conn.release();
    }
  }
}

import { pool } from '../config/db.js'

export default class Genre {

  static async getAll() {
    const [rows] = await pool.query(`SELECT * FROM genres`)
    return rows
  }

  static async getById(id) {
    const [rows] = await pool.query(
      `SELECT * FROM genres WHERE id = ?`,
      [id]
    )
    return rows[0]
  }

  static async create(data) {
    const { name } = data

    // validar duplicado
    const [existing] = await pool.query(
      `SELECT id FROM genres WHERE name = ?`,
      [name]
    )

    if (existing.length > 0) {
      throw new Error('El género ya existe')
    }

    const [result] = await pool.query(
      `INSERT INTO genres (name) VALUES (?)`,
      [name]
    )

    return { id: result.insertId }
  }

  static async update(id, data) {
    const { name } = data

    const [existing] = await pool.query(
      `SELECT id FROM genres WHERE id = ?`,
      [id]
    )

    if (existing.length === 0) {
      throw new Error('El género no existe')
    }

    await pool.query(
      `UPDATE genres SET name = ? WHERE id = ?`,
      [name, id]
    )

    return { updated: true }
  }

  static async delete(id) {

    const [existing] = await pool.query(
      `SELECT id FROM genres WHERE id = ?`,
      [id]
    )

    if (existing.length === 0) {
      throw new Error('El género no existe')
    }

    await pool.query(
      `DELETE FROM genres WHERE id = ?`,
      [id]
    )

    return { deleted: true }
  }
}
import { pool } from '../config/db.js'

export default class Director {

  static async getAll() {
    const [rows] = await pool.query(`SELECT * FROM directors`)
    return rows
  }

  static async getById(id) {
    const [rows] = await pool.query(
      `SELECT * FROM directors WHERE id = ?`,
      [id]
    )
    return rows[0]
  }

  static async create(data) {
    const { full_name } = data

    const [existing] = await pool.query(
      `SELECT id FROM directors WHERE full_name = ?`,
      [full_name]
    )

    if (existing.length > 0) {
      throw new Error('El director ya existe')
    }

    const [result] = await pool.query(
      `INSERT INTO directors (full_name) VALUES (?)`,
      [full_name]
    )

    return { id: result.insertId }
  }

  static async update(id, data) {
    const { full_name } = data

    const [existing] = await pool.query(
      `SELECT id FROM directors WHERE id = ?`,
      [id]
    )

    if (existing.length === 0) {
      throw new Error('El director no existe')
    }

    await pool.query(
      `UPDATE directors SET full_name = ? WHERE id = ?`,
      [full_name, id]
    )

    return { updated: true }
  }

  static async delete(id) {

    const [existing] = await pool.query(
      `SELECT id FROM directors WHERE id = ?`,
      [id]
    )

    if (existing.length === 0) {
      throw new Error('El director no existe')
    }

    await pool.query(
      `DELETE FROM directors WHERE id = ?`,
      [id]
    )

    return { deleted: true }
  }
}
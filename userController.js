import { db } from "../config/db.js";

export const createBooking = async (req,res) => {
    const {name,date,time} = req.body
    try {
        const sql = `INSERT INTO book (name,date,time) VALUES (?,?,?)`
        const [result] = await db.query(sql,[name,date,time])
        return res.status(200).json(result)
    } catch (error) {
        console.error("error",error)
        return res.status(500).json(error)
    }
}

export const getBooking = async (req,res) => {
    try {
        const sql = `SELECT * FROM book`    
        const [rows] = await db.query(sql)
        return  res.status(200).json(rows)
    } catch (error) {
        console.error("error",error)
        return res.status(500).json(error)
    }
}
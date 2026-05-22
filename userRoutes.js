import express from "express"
import { createBooking,getBooking } from "../controllers/userController.js"

const router = express.Router()

router.post("/create",createBooking)
router.get("/get",getBooking)
export default router
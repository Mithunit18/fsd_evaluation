import express from "express"
import loginController from "../controllers/loginController.js"
import {addItem, getItems, deleteItem} from "../controllers/itemController.js"

const router = express.Router();

router.post("/login",loginController);
router.get("/getItems",getItems);
router.post("/addItems",addItem);
router.delete("/deleteItem/:id",deleteItem);

export default router;



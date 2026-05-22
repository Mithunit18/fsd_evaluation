import db from "../config/db.js";


// GET ITEMS
export const getItems = async (req, res) => {

    try {

        const sql = "SELECT * FROM item";

        const [result] = await db.query(sql);

        if (result.length > 0) {

            return res.status(200).json({
                message: "Fetched Successfully",
                data: result
            });

        } else {

            return res.status(404).json({
                message: "No Items Found"
            });

        }

    } catch (error) {

        return res.status(500).json({
            message: "Internal Server Error"
        });

    }

};


// ADD ITEM
export const addItem = async (req, res) => {

    try {

        const { name } = req.body;

        const sql = "INSERT INTO item(name) VALUES(?)";

        await db.query(sql, [name]);

        return res.status(201).json({
            message: "Item Added Successfully"
        });

    } catch (error) {

        return res.status(500).json({
            message: "Internal Server Error"
        });

    }

};

export const deleteItem = async(req,res) => {
    const {id} = req.params;
    try {
        const sql = "delete from item where id = ?";
        const [result] = await db.query(sql,[id]);
        res.status(200).json({message:"Deleted successfully"});
    } catch (error) {
        res.status(404).json({message:"Could not find"});
    }
}


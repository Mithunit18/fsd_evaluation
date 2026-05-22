import db from "../config/db.js";

const loginController = async (req, res) => {

    try {

        const { email, password } = req.body;

        const sql =
            "SELECT * FROM users WHERE email = ? AND password = ?";

        const [result] = await db.query(sql, [
            email,
            password
        ]);

        if (result.length > 0) {

            return res.status(200).json({
                message: "Login Success"
            });

        } else {

            return res.status(404).json({
                message: "Invalid Credentials"
            });

        }

    } catch (error) {

        return res.status(500).json({
            message: "Internal Server Error"
        });

    }

};

export default loginController;
import mysql2 from "mysql2";


const pool = mysql2.createPool({
    host:"localhost",
    user:"root",
    password:"mithun123@",
    database:"todo",
    port:3306
})

pool.getConnection((err,connection) => {
    if(err){
        console.log("connection failed");
        console.log(err);
    } else {
        console.log("connection successfull");
        connection.release();
    }
});

export default pool.promise();
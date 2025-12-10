import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import pgData from "./config/db.js";
import userRoutes from "./router/userRoutes.js";
import errorhandler from "./middlewares/errorhandler.js";

pgData.connect();

dotenv.config();
const app = express();
const port = process.env.PORT || 4004;

app.get("/", async (req, res) => {
    console.log("Start");
    const result = await pgData.query("SELECT current_database()");
    res.send(`The database name is : ${result.rows[0].current_database}`)
});



app.use(express.json());
app.use(cors());

app.use("/api/", userRoutes);

app.use(errorhandler);


app.listen(port, () => console.log(`Server running on port ${ port }`));

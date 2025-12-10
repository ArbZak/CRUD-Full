import pkg from "pg";
const { Pool } = pkg;

const pgData = new Pool({
    user: "postgres",
    host: "localhost",
    database: "usersList",
    password: "4312",
    port: 5432
});

pgData.on("connect", () => {
    console.log("postgrees is connected")
});



export default pgData;
import pgData from "../config/db.js";

export const getAllUsers = async() => {
    const result = await pgData.query("SELECT * FROM users");
    return result.rows;
};

export const getAllUsersById = async (id) => {
    const result = await pgData.query("SELECT * FROM users where id = $1", [id]);
    return result.rows[0];
};


export const createAllUsers = async (name, email) => {
    const result = await pgData.query("INSERT INTO users (name, email) VALUES ($1, $2) RETURNING * ", [name, email]);
    return result.rows[0];
};

export const updateAllUsers = async (id, name, email) => {
  const result = await pgData.query(
    "UPDATE users SET name=$1, email=$2 WHERE id=$3 RETURNING *",
    [name, email, id]
  );
  return result.rows[0];
};



export const deleteAllUsers = async (id) => {
    const result = await pgData.query("DELETE FROM users WHERE id=$1 RETURNING *", [id]);
    return result.rows;
}


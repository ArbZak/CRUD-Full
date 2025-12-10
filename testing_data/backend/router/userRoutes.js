import express from "express";
import {
    createUser,
    getUsers,
    getUsersById,
    updateUsers,
    deleteUsers
} from "../controllers/userControllers.js";

const router = express.Router();

router.post("/user", createUser);
router.get("/user", getUsers);
router.get("/user/:id", getUsersById);
router.patch("/user/:id", updateUsers);
router.delete("/user/:id", deleteUsers);

export default router;

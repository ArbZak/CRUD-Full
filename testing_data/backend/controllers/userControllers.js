
import { createAllUsers, deleteAllUsers, getAllUsers, getAllUsersById, updateAllUsers } from "../models/userModel.js";



const handleResponse = (res, status, message, data = null) => {
    res.status(status).json({
        status,
        message,
        data,
    });
};



export const createUser = async (req, res, next) => {
    const {name, email} = req.body
    try {
        const newUser = await createAllUsers(name, email);
        handleResponse(res, 201, "User Created", newUser)
    } catch (error) {
        
        next(error);
    }
};


export const getUsers = async (req, res, next) => {
    
    try {
        const users = await getAllUsers();
        handleResponse(res, 200, "Got Users ", users)
    } catch (error) {
        
        next(error);
    }
};


export const getUsersById = async (req, res, next) => {
    try {
        const userId = await getAllUsersById(req.params.id);
        if (!userId) return handleResponse(res, 404, "user not exist");
        handleResponse(res, 200, "user got by id", userId);
    } catch (error) {
        
        next(error);
    }
};


export const updateUsers = async (req, res, next) => {
    const {name, email} = req.body;
    try {
        const userUpdate = await updateAllUsers(req.params.id, name, email);
        if (!userUpdate) return handleResponse(res, 404, "user not exist");
        handleResponse(res, 200, "user got updated", userUpdate);
    } catch (error) {
        
        next(error);
    }
};




export const deleteUsers = async (req, res, next) => {
    try {
        const userDelete = await deleteAllUsers(req.params.id);
        if (!userDelete) return handleResponse(res, 404, "user not exist");
        handleResponse(res, 200, "user got deleted", userDelete);
    } catch (error) {
       
        next(error);
    }
};




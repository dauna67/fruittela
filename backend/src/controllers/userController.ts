// src/controllers/userController.ts

import { Request, Response } from 'express';

// Example User Controller
export const getUsers = (req: Request, res: Response) => {
    res.send('Get all users');
};

export const createUser = (req: Request, res: Response) => {
    res.send('Create a new user');
};
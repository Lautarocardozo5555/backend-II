import { generateToken } from '../utils/jwt.js';
import SessionsService from '../services/sessions.service.js';

export const registerResponse = (req, res) => {
    res.status(201).json({
        status:"success",
        message:"Usuario registrado exitosamente",
        payload: {
            id: req.user._id,
            first_name: req.user.first_name,
            last_name: req.user.last_name,
            email: req.user.email,
            role: req.user.role
        }
    })
}

export const loginResponse = (req, res) => {
    const tokenPayload = SessionsService.buildTokenPayload(req.user);

const token  = generateToken(tokenPayload)

    res.cookie("currentUser", token, {
        httpOnly: true,
        maxAge: 60 * 60 * 1000, //1 hora
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production"
    })
    res.status(200).json({
        status:"success",
        message:"Usuario logueado exitosamente"
    })
}

export const getCurrentUser = (req, res) => {
    res.status(200).json({
        status: "success",
        payload: SessionsService.buildCurrentUser(req.user)
    })
}

export const logout = (req, res) => {
    res.clearCookie("currentUser")
    res.status(200).json({
        status: "success",
        message: "Usuario deslogueado exitosamente"
    })
}
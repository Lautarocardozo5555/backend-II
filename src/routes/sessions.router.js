import { Router } from "express"
import passport from "passport"
import { registerResponse, 
    loginResponse, 
    getCurrentUser, 
    logout } from "../controllers/sessions.controller.js"
import { passportAuth } from "../middlewares/passportAuth.middleware.js"

const router = Router()

//registro delegado a passport
router.post('/register', passportAuth("register"), registerResponse)
// Login delegado en Passport 
router.post('/login', passportAuth('login'), loginResponse)
// Ruta protegida current delegada en Passport ('current')
router.get('/current', passportAuth('current'), getCurrentUser);
//logout
router.post('/logout', logout)

export default router
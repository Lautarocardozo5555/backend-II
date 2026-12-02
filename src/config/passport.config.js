import passport from "passport"
import { Strategy as LocalStrategy  } from "passport-local"
import { Strategy as JWTStrategy, ExtractJwt } from "passport-jwt"
import { UserModel } from "../models/User.js"
import { createHash, isValidPassword } from "../utils/hash.js"
import SessionsService from "../services/sessions.service.js"

//extractor de jwt desde la cookie currentUser
const cookieExtractor = (req) => {
    let token = null
    if (req && req.cookies) {
        token = req.cookies["currentUser"]
    }
    return token
}
//Estrategia register
passport.use("register", new LocalStrategy({
    usernameField: "email", 
    passReqToCallback: true
}, async (req, email, password, done) => {
    try{
        const {first_name, last_name, } = req.body
        if(!first_name || !last_name || !email || !password) {
            return done(null, false, {statusCode: 400, message: "Todos los campos son obligatorios"})
        }
        const normalizedEmail = SessionsService.normalizeEmail(email)

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        
        if (!emailRegex.test(normalizedEmail)) {
            return done(null, false, {statusCode: 400, message: "Formato de email inválido"})
        }
        if(password.length < 8) {
            return done(null, false, {statusCode: 400, message: "La contraseña debe tener al menos 8 caracteres"})
        } 
        const userExists = await UserModel.findOne({email: normalizedEmail})

        if(userExists) {
            return done (null, false, {message: "El usuario ya existe", statusCode: 409})
        }
        const hashedPassword = await createHash(password)

        const newUser = await UserModel.create({
            first_name: first_name.trim(),
            last_name: last_name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: "user"
        })
        return done(null, newUser)
    } catch (error) {
        return done(error)
    }
}))
//estrategia login
passport.use("login", new LocalStrategy({
    usernameField: "email"
    
}, async (email, password, done) =>{
    try{
if (!email || !password) {
            return done(null, false, { message: "Credenciales inválidas", statusCode: 401 })
        }

        const normalizedEmail = SessionsService.normalizeEmail(email);

        const user = await UserModel.findOne({ email: normalizedEmail })

        if (!user) {
            return done(null, false, { message: "Credenciales inválidas", statusCode: 401 })
        }

        const validPassword = await isValidPassword(password, user.password)

        if (!validPassword) {
            return done(null, false, { message: "Credenciales inválidas", statusCode: 401 })
        }

        return done(null, user)

    } catch (error) {
        return done(error)
    }
}));

//Estrategia current
passport.use("current", new JWTStrategy({
    jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
    secretOrKey: process.env.JWT_SECRET
}, async (jwt_payload, done) => {
    try{
        if (!jwt_payload) {
            return done(null, false, { message: "No autenticado" })
        }
        return done (null, SessionsService.buildCurrentUser(jwt_payload))
    } catch (error) {
        return done (error)
    }
}))
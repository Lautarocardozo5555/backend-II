import express from "express"
import cookieParser from "cookie-parser"
import passport from "passport"
import "./config/passport.config.js"
import sessionRoutes from "./routes/sessions.router.js"

const app = express ()

app.use(express.json())
app.use(cookieParser())
//inicializar passport 
app.use(passport.initialize())
//health check
app.get("/api/health", (req, res)=> {
    res.json({status:"ok", message: "Servidor activo"})
})
//rutas
// app.use("/api/events", eventsRouter)
app.use("/api/sessions", sessionRoutes)

export default app;
import passport from "passport";

export const passportAuth = (strategy) => (req, res, next) => {
    passport.authenticate(
        strategy,
        { session: false },
        (err, user, info) => {

            if (err) {
                return next(err);
            }

            if (!user) {

                if (strategy === "login") {
                    return res.status(401).json({
                        status: "error",
                        message: "Credenciales inválidas"
                    });
                }

                if (strategy === "current") {
                    return res.status(401).json({
                        status: "error",
                        message: "No autorizado"
                    });
                }

                return res.status(info?.statusCode || 400).json({
                    status: "error",
                    message: info?.message || "No se pudo registrar el usuario"
                });
            }

            req.user = user;
            next();
        }
    )(req, res, next);
};
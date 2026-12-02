export default class SessionsService {

    static normalizeEmail(email) {
        return email.toLowerCase().trim();
    }

    static buildTokenPayload(user) {
        return {
            id: user._id,
            email: user.email,
            role: user.role
        };
    }

    static buildCurrentUser(user) {
        return {
            id: user.id || user._id,
            email: user.email,
            role: user.role
        };
    }
}
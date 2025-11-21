import cookieParser from 'cookie-parser';
import { getSession } from './session.js';

export const cookieMiddleware = cookieParser();

export function attachSession(req, res, next) {
    const id = req.cookies?.session_id;
    if (id) {
        const sess = getSession(id);
        if (sess) {
            req.session = sess;
        }
    }
    next();
}

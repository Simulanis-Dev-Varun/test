import limiter from "express-rate-limit"
import ENV from "../../env.js";

const limiterRate = {
    windowMs: Number(ENV.RATE_LIMIT_TIMER * 1000),
    limit: Number(ENV.RATE_LIMIT_FREQUENCY),
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        return res.status(422).json({
            message: "Too many requests, Please try again later!",
            status: false,
        })
    }
}

const createNoOpMiddleware = () => (req, res, next) => next();

export const createRateLimiter = () => {
    return ENV.RATE_LIMIT_FREQUENCY > 0 ? limiter({ ...limiterRate }) : createNoOpMiddleware();
};
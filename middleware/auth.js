
const bcrypt = require("bcryptjs");

const auth = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Basic ")) {
            res.set("WWW-Authenticate", 'Basic realm="User Management API"');

            return res.status(401).json({
                message: "Authentication required"
            });
        }

        const credentials = Buffer.from(
            authHeader.split(" ")[1],
            "base64"
        ).toString("utf8");

        const separator = credentials.indexOf(":");

        if (separator === -1) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const username = credentials.substring(0, separator);
        const password = credentials.substring(separator + 1);

        const validUsername =
            username === process.env.ADMIN_USERNAME;

        const validPassword = await bcrypt.compare(
            password,
            process.env.ADMIN_PASSWORD_HASH || ""
        );

        if (!validUsername || !validPassword) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        next();

    } catch (error) {
        res.status(500).json({
            message: "Authentication error"
        });
    }
};

module.exports = auth;

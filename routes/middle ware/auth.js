const basicAuth = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Basic ")) {

        return res.status(401).json({
            message: "Authorization Required"
        });
    }

    const base64Credentials = authHeader.split(" ")[1];

    const credentials = Buffer
        .from(base64Credentials, "base64")
        .toString("ascii");

    const [username, password] = credentials.split(":");

    if (username === "admin" && password === "1234") {

        next();

    } else {

        return res.status(401).json({
            message: "Invalid Credentials"
        });
    }
};

module.exports = basicAuth;
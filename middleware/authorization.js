const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) {
  try {
    const token = req.headers.authorization;
    if (!token) {
      return res.status(401).json({
        message: "Token not found",
      });
    }
    const [bearer, access_token] = token.split(" ");
    if (bearer !== "Bearer" || !access_token) {
      return res.status(401).json({
        message: "Bearer not found or invalid access token",
      });
    }
    jwt.verify(access_token, process.env.SECRET_KEY, (err, decoded) => {
      if (err) {
        return res.status(403).json({
          message: "Invalid token",
        });
      }
      req.user = decoded;
      next();
    });
  } catch (error) {
    console.error("Auth middleware error: ", error.message);
    return res.status(500).json({
      message: "Internal server error!",
    });
  }
};

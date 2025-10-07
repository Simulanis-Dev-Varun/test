import jwt from "jsonwebtoken";
import ENV from "../../env.js";

export const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");
    var token = authHeader?.split(" ")[1];
    if (!token || token === "") {
      return res.status(401).json({ message: "Unauthorized", status: false });
    }
    let decodedToken = null;

    try {
      decodedToken = jwt.verify(token, ENV.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ message: "Unauthorized", status: false });
    }

    if (!decodedToken) {
      req.isAuth = false;
      return res.status(401).json({ status: false, message: "Unauthorized" });
    }
    if (decodedToken) {
      req.userUUID = decodedToken?.uuid;
      req.groupId = decodedToken?.groupId;
      req.token = token;
      req.channelId = decodedToken.channel;
      return next();
    }
  } catch (error) {
    console.log(error);
    return res.status(401).json({ status: false, message: "Unauthorized" });
  }
};

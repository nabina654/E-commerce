import jwt from "jsonwebtoken";

export const verifyToken = (payload) => {

    return jwt.verifyToken = (payload, "secretKey")
}

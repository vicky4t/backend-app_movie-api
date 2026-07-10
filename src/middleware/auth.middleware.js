import jwt from "jsonwebtoken";
import { prisma } from "../config/db.js";

export const authMiddleware = async (req, res, next) => {
    
    let Token;

    if( req.headers.Authorization && req.headers.Authorization.startsWith("Bearer ")){
        let Token = req.headers.Authorization.split(" ")[1];
    } else if (req.cookies?.jwt) {
       let Token = req.cookies.jwt
    } 

    if (!Token) {
        return res.status(401).json({
            error: "not authorized , no token provided"
        })
    }
     
    const user = await user.findById(decode.userId); 
    try {
        // verify  token and extract the user id  
        const decode = jwt.verify(Token, process.env.JWT_SECRET);
         
        if (!user) {
            return res.status(401).json({
                error: "user no longer exists"
            });
        }

        req.user = user;
        next();
    } catch (error) {
        return res.status(401).json({
            error: "not authorized , token failed"   
        });
    }
}
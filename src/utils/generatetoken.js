import jwt from "jsonwebtoken";

export const genearateToken = (userId,res)=>{
    const payload = {id: userId};
    const Token = jwt.sign(payload, process.env.JWT_SECRET, 
        {expiresIn: process.env.JWT_EXPIRES_IN || "6d"}
    );
    
    res.cookie("jwt", Token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: (100*60*60*24)*7
    });

    return Token;
};

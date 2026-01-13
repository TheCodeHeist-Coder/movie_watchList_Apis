import jwt from 'jsonwebtoken';
import { prisma } from '../lib/prisma.js';
import { error } from 'node:console';





export const authMiddleware = async(req, res, next) => {
    
    const authHeader = req.headers['authorization'] ?? " ";
  const [, token] = authHeader.trim().split(/\s+/)
 


    if(!token){
        return res.status(401).json({
            error: "Not authorized..."
        })
    }


    try {
       const user = jwt.verify(token, process.env.JWT_SECRET)
            req.user = user;
            next();

    } catch (error) {
        console.error(error)
           return res.status(401).json({
            error: "Not authorized, request failed"
        })
    }



    


}
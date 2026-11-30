import type { Request,Response,NextFunction } from "express"
import type { roles } from "./auth.middlewareType"
import jwt, { type JwtPayload } from 'jsonwebtoken';
import { configData } from "../config/env";
import { pool } from "../config/db";



export const authMiddleWare=(...roles:roles[])=>{

    return async(req:Request,res:Response,next:NextFunction)=>{

        // token ->Bearer <JWT_TOKEN

        const {bearer}=req.headers
        if(!bearer){

            return

        }
        

        const verifytoken= jwt.verify(bearer as string, configData.private_key)as JwtPayload
      
        const dbExist= await pool.query(
            `SELECT * FROM users WHERE id=$1`,[verifytoken.id]

        )
    
        if(dbExist.rowCount===0){
            return
        }

        if(!roles.includes(dbExist.rows[0].role)){

            console.log("no role here")

        }


    req.user=verifytoken

    next()

    }

    

}
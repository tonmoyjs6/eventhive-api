import type { NextFunction, Request,Response} from "express"
import AppError from "../utils/appError"

const globalErrorHandeler=(err:any,req:Request,res:Response,next:NextFunction)=>{


    if(err instanceof AppError){
        return res.status(err.statusCode).json({
            message:err.message,
            status:err.statusCode
        })
    }

    res.status(500).json({
        message:"Internal server Error",
        status:500
    })


}

export default globalErrorHandeler
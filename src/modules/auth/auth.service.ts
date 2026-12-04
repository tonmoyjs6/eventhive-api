import { pool } from "../../config/db"
import { configData } from "../../config/env"
import type { roles } from "../../middleware/auth.middlewareType"
import type {  IUserType } from "./auth.interface"
import bcrypt from "bcrypt"

import jwt from "jsonwebtoken"
import AppError from "../../utils/appError"


const createSignUpUser=async(payload:IUserType)=>{

    const {name,email,password,role}=payload
    const hashPassword=await bcrypt.hash(password,12)


    if(!name || !email || !password || !role){
        throw new AppError("validation failure",400)
    }

    const emailExist= await pool.query(`
        SELECT * FROM users WHERE email=$1
        
        `,[email])


    if(emailExist.rows.length> 0){
        throw new AppError("email already registered",409)
    }

    const result= await pool.query(
        `
        INSERT INTO users(name,email,password,role)
        VALUES($1,$2,$3,$4) RETURNING *
        
        
        `,[name,email,hashPassword,role]

        


    )

    delete result.rows[0].password

    return result

  


    

}

const loginUser=async(data:IUserType)=>{
 


    const {email,password}=data

    if(!email || password){
        throw new AppError("validation failure",400)
    }

    const emailExist=await pool.query(`
        SELECT * FROM users WHERE email=$1
        
        `,[email])
   
    // rowCount==0  
    if(emailExist.rowCount===0){
        
        throw new AppError("invalid email or password",401)
    }
    const passwordValid=await bcrypt.compare(password, emailExist.rows[0].password)
    
    if(!passwordValid){
         throw new AppError("validation failure",400)
    }


    const payload={
        id:emailExist.rows[0].id,
        email:emailExist.rows[0].email,
        role:emailExist.rows[0].role
    }
    
    const token= jwt.sign(payload,configData.private_key,{expiresIn:"7d"} )
    delete emailExist.rows[0].password
    const user=emailExist.rows[0]

    return {token,user}


}


export const authService={
    createSignUpUser,
    loginUser
    
}
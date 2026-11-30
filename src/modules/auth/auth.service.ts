import { pool } from "../../config/db"
import { configData } from "../../config/env"
import type { roles } from "../../middleware/auth.middlewareType"
import type { IEvents, IUserType } from "./auth.interface"
import bcrypt from "bcrypt"

import jwt from "jsonwebtoken"


const createSignUpUser=async(payload:IUserType)=>{

    const {name,email,password,role}=payload
    const hashPassword=await bcrypt.hash(password,12)
    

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
    // !todo
    // first email valid or false
    // valid then email valid or false :return
    //valid token and data pathabo


    const {email,password}=data

    const emailExist=await pool.query(`
        SELECT * FROM users WHERE email=$1
        
        `,[email])
   
    // rowCount==0  
    if(emailExist.rowCount===0){
        // throw new Error()
        return 
    }
    const passwordValid=await bcrypt.compare(password, emailExist.rows[0].password)
    
    if(!passwordValid){
        return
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



const createEventToDb=async(payload:IEvents,id:number)=>{


    const { title,description,category,date,location,total_seats,price}=payload



    const result=await pool.query(
        `INSERT INTO events(
        title,description,category,date,location,total_seats,available_seats,price,organizer_id) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,[ title,description,category,date,location,total_seats,total_seats,price,id]
    )

    return result



}





const getALLEventsToDb=async(search:string | undefined)=>{

    if(search){
        const result=await pool.query(`
            SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $2 ORDER BY created_at DESC
            
            
            `,[`%${search}%`,`%${search}%`])

        return result    
    }
    else{
        const result=await pool.query(`
            SELECT * FROM events 
            
            
            `)

        return result    
    }


}

export const authService={
    createSignUpUser,
    loginUser,
    createEventToDb,
    getALLEventsToDb
}
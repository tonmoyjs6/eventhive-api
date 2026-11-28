import { pool } from "../../config/db"
import type { IUserType } from "./auth.interface"
import bcrypt from "bcrypt"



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


export const authService={
    createSignUpUser
}
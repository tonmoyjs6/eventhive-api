import app from "./app";
import { userCreateToDb } from "./config/db";
import { configData } from "./config/env";



userCreateToDb()

app.listen(configData.port, ()=>{
    console.log(`Run on from ${configData.port}`)
})

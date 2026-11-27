import app from "./app";
import { configData } from "./config/env";





app.listen(configData.port, ()=>{
    console.log(`Run on from ${configData.port}`)
})

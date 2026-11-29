

import dotenv from "dotenv"
import path from "path"

dotenv.config({path:path.join(process.cwd(),".env")})


export const configData={
    port:process.env.PORT,
    connection_string_db:process.env.CONNECTION_STRING_DB,
    private_key:process.env.SECRET_KEY as string
}

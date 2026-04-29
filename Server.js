import express from "express"
import ConnectDB from "./config/mongodb.js"
import crudRouter from "./routes/crudRoutes.js"
import cors from "cors"
const app = express()
const port = 5000
ConnectDB()
app.use (express.json())
app.use(cors())

app.get("/",(req,res)=>{
    res.send("api working")
})
app.use("/api/crud",crudRouter )
app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})


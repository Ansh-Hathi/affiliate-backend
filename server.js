const mongoose=require('mongoose')
const dotenv=require('dotenv')
dotenv.config({path:"./config.env"})

const app=require("./app")

mongoose.connect(process.env.DATABASE)
.then(()=>{
    console.log("Mongodb connected successfully")
})
.catch((err)=>{
    console.log("Mongodb connection error:",err)
})

const port=process.env.PORT || 3000;
app.listen(port,()=>{
    console.log(`Server running at port ${port}`)
})
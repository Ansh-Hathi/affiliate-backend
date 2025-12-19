const express=require('express')

const cookieParser=require('cookie-parser')
const app=express()
app.use(express.json());
app.use(cookieParser())
const orderRouter=require("./routes/orderRoutes");
const affiliateRouter=require("./routes/affiliateRoutes")

app.get("/",(req,res)=>{
    res.status(200).json({
        status:"Success",
        message:"App running successfully"
    })

})
app.use("/affiliate",affiliateRouter);
app.use("/order",orderRouter);

module.exports=app;

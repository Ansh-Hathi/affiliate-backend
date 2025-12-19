const mongoose=require('mongoose')
const orderSchema=new mongoose.Schema({
    amount:{
        type:Number,
        required:true
    },

    affiliateCode:{
        type:String
    }
})

const Order=mongoose.model('Order',orderSchema);
module.exports=Order
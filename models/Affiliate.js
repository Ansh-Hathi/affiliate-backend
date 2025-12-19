const mongoose=require('mongoose')


const affiliateSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,'Name is required']
    },
    affiliateCode:{
        type:String,
        unique:true,
        required:[true,'Affiliate code is required']
    },
    commissionEarned:{
        type:Number,
        default:0
    }
})

const Affiliate=mongoose.model('Affiliate',affiliateSchema);
module.exports=Affiliate;
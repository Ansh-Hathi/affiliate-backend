const Affiliate=require("../models/Affiliate")

exports.trackAffiliate=async(req,res)=>{
    const {code}=req.params;
    const affiliate=await Affiliate.findOne({
        affiliateCode : code
    });
    if(!affiliate){
        return res.status(404).json({
            status:"Failed",
            message:"Invalid link"
        })
    }

    res.cookie("affiliate", code, {
    maxAge: 24 * 60 * 60 * 1000,
    httpOnly: true
  });

  res.send("Affiliate tracked successfully");
}
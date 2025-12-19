const Order=require("../models/Order")
const Affiliate=require("../models/Affiliate");

exports.createOrder = async (req, res) => {
  const { amount } = req.body;
  const affiliateCode = req.cookies.affiliate;

  console.log("Affiliate from cookie:", affiliateCode);

  const order = await Order.create({
    amount,
    affiliateCode
  });

  if (affiliateCode) {
    const commission = amount * 0.1;

    await Affiliate.findOneAndUpdate(
      { affiliateCode },
      { $inc: { commissionEarned: commission } }
    );
  }

  res.json({
    message: "Order placed successfully",
    affiliateCode
  });
};

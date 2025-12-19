const express = require("express");
const router = express.Router();
const { trackAffiliate } = require("../controllers/affiliateController");
const Affiliate = require("../models/Affiliate");

// TEMP route – create affiliate
router.post("/create", async (req, res) => {
  const affiliate = await Affiliate.create({
    name: "Ansh",
    affiliateCode: "ansh123"
  });

  res.json(affiliate);
});

router.get("/:code", trackAffiliate);

module.exports = router;

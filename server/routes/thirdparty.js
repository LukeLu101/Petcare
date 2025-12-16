const express = require("express");
const fetch = require("node-fetch");
const router = express.Router();

/**
 * Example server-side proxy to a third-party API.
 * The mobile client must talk only to our API, not directly to third-party.
 */
router.get("/breeds", async (req, res) => {
  try {
    const url = process.env.THIRD_PARTY_BREEDS_API;
    const r = await fetch(url);
    const json = await r.json();
    // Return a small subset to the mobile app
    res.json(json.slice(0, 50));
  } catch (err) {
    res.status(500).json({ message: "Third party fetch failed" });
  }
});

module.exports = router;
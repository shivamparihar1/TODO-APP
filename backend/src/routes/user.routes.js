const express = require("express");
const router = express.Router();
const {registerUser} = require("../controllers/user.controller.js");

router.post("/register", registerUser);
// router.get("/login", loginUser);
// router.get("/logout", logoutUser); 

module.exports = router;
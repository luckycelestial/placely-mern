const express = require("express")
const router = express.Router();

const {registerUser} = require("../controller/userController")

router.post("/require",registerUser)

module.exports = router;
const express = require('express');
const authController = require("../controllers/auth.controller")

const router = express.Router();

// POST /api/auth/register --> this is the endpoint for user registration
router.post("/register", authController.userRegisterController)



// POST /api/auth/login --> this is the endpoint for user login
router.post("/login", authController.userLoginController)


// POST /api/auth/logout --> this is the endpoint for user logout

router.post("/logout", authController.userLogoutController)




module.exports = router

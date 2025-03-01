const express = require("express");
const router = express.Router();

const licenceController = require("../controllers/licence.controller");

//GET User List
router.get("/",  licenceController.getAllLicence); //view,no_access,manage
router.post("/",  licenceController.createLicence); //view,no_access,manage






module.exports = router;
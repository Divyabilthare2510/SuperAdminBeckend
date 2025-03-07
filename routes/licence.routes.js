const express = require("express");
const router = express.Router();

const licenceController = require("../controllers/licence.controller");

//GET User List


router.get("/",  licenceController.getAllLicence); //view,no_access,manage
// router.post("/",  licenceController.acquireLicence); //view,no_access,manage


//plan APi
router.get("/plan-list",licenceController.getPlanList)
router.post("/plan",licenceController.createPlan)
router.post("/issue-plan",licenceController.issuePlan)

//active,in-active plan
router.post("/activate-plan/:plan_id",licenceController.activatePlan);
router.post("/in-activate-plan/:plan_id",licenceController.inActivatePlan)


module.exports = router;
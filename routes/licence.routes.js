const express = require("express");
const router = express.Router();

const licenceController = require("../controllers/licence.controller");
const { authenticateUser} = require("../middlewares/authMiddleware");


//licence routes
router.get('/',authenticateUser,licenceController.getLicenceList)
router.get('/acquire-licence/:tenant_id_organization',authenticateUser,licenceController.acquireLicence)
router.post('/issue-licence',authenticateUser,licenceController.issueLicence)

//plan APi
router.get("/plan-list",authenticateUser,licenceController.getPlanList)
router.post("/plan",authenticateUser,licenceController.createPlan)
router.post("/issue-plan",authenticateUser,licenceController.issuePlan)

//active,in-active plan
router.post("/activate-plan/:plan_id",authenticateUser,licenceController.activatePlan);
router.post("/in-activate-plan/:plan_id",authenticateUser,licenceController.inActivatePlan)


//subscription plans
router.get("/subscription-plans",authenticateUser,  licenceController.getAllSubscription); 

module.exports = router;
const express = require("express");
const router = express.Router();

const licenceController = require("../controllers/licence.controller");


//licence routes
router.get('/',licenceController.getLicenceList)
router.get('/acquire-licence/:tenant_id_organization',licenceController.acquireLicence)
router.post('/issue-licence',licenceController.issueLicence)

//plan APi
router.get("/plan-list",licenceController.getPlanList)
router.post("/plan",licenceController.createPlan)
router.post("/issue-plan",licenceController.issuePlan)

//active,in-active plan
router.post("/activate-plan/:plan_id",licenceController.activatePlan);
router.post("/in-activate-plan/:plan_id",licenceController.inActivatePlan)


//subscription plans
router.get("/subscription-plans",  licenceController.getAllSubscription); 

module.exports = router;
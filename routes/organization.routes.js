const express = require("express");
const router = express.Router();
const organizationController = require("../controllers/organization.controller");
const { authenticateUser} = require("../middlewares/authMiddleware");


router.get("/",authenticateUser, organizationController.getAllOrganization);
router.get("/:organization_id_PK",authenticateUser, organizationController.getOrganizationById);
router.post('/',authenticateUser,organizationController.createOrganization);
router.patch('/:organization_id_PK',authenticateUser,organizationController.updateOrganization);
router.delete('/:organization_id_PK',authenticateUser,organizationController.deleteOrganization);


router.post('/get_tenant_id',organizationController.getTenantId);
module.exports = router;
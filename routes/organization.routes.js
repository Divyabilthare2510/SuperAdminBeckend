const express = require("express");
const router = express.Router();
const organizationController = require("../controllers/organization.controller");


router.get("/", organizationController.getAllOrganization);
router.get("/:organization_id_PK", organizationController.getOrganizationById);
router.post('/',organizationController.createOrganization);
router.patch('/:organization_id_PK',organizationController.updateOrganization);
router.delete('/:organization_id_PK',organizationController.deleteOrganization);

module.exports = router;
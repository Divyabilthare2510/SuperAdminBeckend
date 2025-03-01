const express = require('express');
const router = express.Router();
const deviceController = require('../controllers/device.contoller');
const { authenticateUser, authorizeRoles,checkModulePermission } = require("../middlewares/authMiddleware");

// router.get('/',authenticateUser, checkModulePermission("device","view"), deviceController.getAllDevices);
// router.get('/:id',authenticateUser, checkModulePermission("device","view"), deviceController.getDeviceById);
// router.post('/', authenticateUser, checkModulePermission("device","manage"),deviceController.createDevice);
// router.patch('/:id',authenticateUser, checkModulePermission("device","manage"), deviceController.updateDevice);
// router.delete('/:id',authenticateUser, checkModulePermission("device","manage"), deviceController.deleteDevice);


router.get('/', deviceController.getAllDevices);
router.get('/:id', deviceController.getDeviceById);
router.post('/',deviceController.createDevice);
router.patch('/:id', deviceController.updateDevice);
router.delete('/:id', deviceController.deleteDevice);

module.exports = router;

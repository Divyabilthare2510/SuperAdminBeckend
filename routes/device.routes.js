const express = require('express');
const router = express.Router();
const deviceController = require('../controllers/device.contoller');
const { authenticateUser, authorizeRoles,checkModulePermission } = require("../middlewares/authMiddleware");

// router.get('/',authenticateUser, checkModulePermission("device","view"), deviceController.getAllDevices);
// router.get('/:id',authenticateUser, checkModulePermission("device","view"), deviceController.getDeviceById);
// router.post('/', authenticateUser, checkModulePermission("device","manage"),deviceController.createDevice);
// router.patch('/:id',authenticateUser, checkModulePermission("device","manage"), deviceController.updateDevice);
// router.delete('/:id',authenticateUser, checkModulePermission("device","manage"), deviceController.deleteDevice);


router.get('/',authenticateUser, deviceController.getAllDevices);
router.get('/:id',authenticateUser, deviceController.getDeviceById);
router.post('/',authenticateUser,deviceController.createDevice);
router.patch('/:id',authenticateUser, deviceController.updateDevice);
router.delete('/:id',authenticateUser, deviceController.deleteDevice);

module.exports = router;

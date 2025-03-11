const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller");
const { authenticateUser, authorizeRoles,checkModulePermission } = require("../middlewares/authMiddleware");

//GET User List
router.get("/",  userController.getAllUsers); //view,no_access,manage

//GET User Detail
router.get("/:user_id_PK",  userController.getUserById);

// router.post("/",authenticateUser, checkModulePermission("employees","manage"),  userController.createEmployee);
router.post("/",  userController.addUsers);

router.patch('/:id', userController.updateUser);

router.delete('/:user_id',userController.deleteUser);

//editUserProfileRoute






module.exports = router;

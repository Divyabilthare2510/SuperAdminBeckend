const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller");
const { authenticateUser, authorizeRoles,checkModulePermission } = require("../middlewares/authMiddleware");

//GET User List
router.get("/",authenticateUser,  userController.getAllUsers); //view,no_access,manage

//GET User Detail
router.get("/:user_id_PK",  userController.getUserById);

// router.post("/",authenticateUser, checkModulePermission("employees","manage"),  userController.createEmployee);
router.post("/",authenticateUser,  userController.addUsers);

router.patch('/:id',authenticateUser, userController.updateUser);

router.delete('/:user_id',authenticateUser,userController.deleteUser);

//editUserProfileRoute






module.exports = router;

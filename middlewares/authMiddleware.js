// const jwt = require("jsonwebtoken");
// require("dotenv").config();
// const JWT_SECRET_KEY = process.env.JWT_SECRET;

// // Middleware to verify JWT

// exports.authenticateUser = (req, res, next) => {

//   const authHeader = req.header("Authorization");

//   if (!authHeader) {
//     console.log(" No token found");
//     return res.status(403).json({ status:false,message: "Access Denied. No token provided." });
//   }

//   try {
//     const token = authHeader.replace("Bearer ", "");
//     const decoded = jwt.verify(token, JWT_SECRET_KEY);
//     req.user = decoded; // Attach user info to request
//     next();
//   } catch (err) {
    
//     res.status(401).json({ status:false,message: "Invalid Token",error:err });
//   }
// };

// // Middleware to check roles
// exports.authorizeRoles = (...roles) => {

//   return (req, res, next) => {
//     if (!roles.includes(req.user.role)) {
//       return res.status(403).json({ message: "Access Denied. You do not have permission." });
//     }
//     next();
//   };
// };

// exports.checkModulePermission = (moduleName, requiredPermission) => {
//   return (req, res, next) => {
//     if (!req.user) {
//       return res.status(401).json({ success: false, message: "Access denied. Unauthorized user." });
//     }

//     // Owners (role = 1) always have access
//     if (req.user.role == 1 || req.user.role == 3) {
//       return next();
//     }

//     // Managers (role = 2) need explicit permissions
//     if (req.user.role === 2) {
//       const userPermissions = req.user.permission || [];

//       console.log("User Permissions:" + JSON.stringify(userPermissions));

//       const findObjectByKey = (array, key, value) => {
//         return array.find(obj => obj[key] === value);
//       };

//       const userModulePermission = findObjectByKey(userPermissions, "module_name", moduleName);

//       console.log("Module Permission:" + JSON.stringify(userModulePermission));

//       var hasPermission = checkPermission(requiredPermission,userModulePermission.permission);
      
//       if (!hasPermission) {
//         return res.status(403).json({ success: false, message: "Access denied: Insufficient permissions." });
//       }
      

//       return next();
//     }

//     // Default: Role 3 (or others) have no access
//     return res.status(403).json({ success: false, message: "Access denied: Unauthorized role." });
//   };
// };

// function checkPermission(requiredPermission, userPermission) {
//   const permissionLevels = { "no_access": 0, "view": 1, "manage": 2 };

//   return permissionLevels[userPermission] >= permissionLevels[requiredPermission];
// }



const jwt = require("jsonwebtoken");
require("dotenv").config();
const JWT_SECRET_KEY = process.env.JWT_SECRET;

// Middleware to verify JWT

exports.authenticateUser = (req, res, next) => {

  const authHeader = req.header("Authorization");

  if (!authHeader) {
    console.log(" No token found");
    return res.status(403).json({ status:false,message: "Access Denied. No token provided." });
  }

  try {
    const token = authHeader.replace("Bearer ", "");
    const decoded = jwt.verify(token, JWT_SECRET_KEY);
    req.user = decoded; // Attach user info to request
    next();
  } catch (err) {
    
    res.status(401).json({ status:false,message: "Invalid Token",error:err });
  }
};

// Middleware to check roles
exports.authorizeRoles = (...roles) => {

  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access Denied. You do not have permission." });
    }
    next();
  };
};

exports.checkModulePermission = (moduleName, requiredPermission) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Access denied. Unauthorized user." });
    }

    // Owners (role = 1) always have access
    if (req.user.role == 1 || req.user.role == 3) {
      return next();
    }

    // Managers (role = 2) need explicit permissions
    if (req.user.role === 2) {
      const userPermissions = req.user.permission || [];

      console.log("User Permissions:" + JSON.stringify(userPermissions));

      const findObjectByKey = (array, key, value) => {
        return array.find(obj => obj[key] === value);
      };

      const userModulePermission = findObjectByKey(userPermissions, "module_name", moduleName);

      console.log("Module Permission:" + JSON.stringify(userModulePermission));

      var hasPermission = checkPermission(requiredPermission,userModulePermission.permission);
      
      if (!hasPermission) {
        return res.status(403).json({ success: false, message: "Access denied: Insufficient permissions." });
      }
      

      return next();
    }

    // Default: Role 3 (or others) have no access
    return res.status(403).json({ success: false, message: "Access denied: Unauthorized role." });
  };
};

function checkPermission(requiredPermission, userPermission) {
  const permissionLevels = { "no_access": 0, "view": 1, "manage": 2 };

  return permissionLevels[userPermission] >= permissionLevels[requiredPermission];
}




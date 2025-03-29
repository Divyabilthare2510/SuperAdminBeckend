const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");

const JWT_SECRET_KEY = process.env.JWT_SECRET;
const AWS_BUCKET_BASE_URL = process.env.AWS_BUCKET_BASE_URL;




exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.getAllUsers();
    // If user is an array, remove password from each user object
    if (Array.isArray(users.users)) {
      users.users = users.users.map(({ password, ...rest }) => rest);
    } else {
      delete users.password;
    }

    res.status(200).json({ status: true, message: "User list found successfully", data:users });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};


exports.getUserById = async (req, res) => {
  try {
    const user = await User.getUserById(req.params.user_id_PK);
    if (!user) return res.status(404).json({ message: "User not found" });


    res
      .status(200)
      .json({ status: true, message: "User Information Found", data: user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addUsers = async (req, res) => {
  try {
    const requiredFields = [
      "first_name",
      "last_name",
      "mobile_number",
      "email",
      "role"
    ];

    for (const field of requiredFields) {
      if (!req.body[field]) {
        return res
          .status(400)
          .json({ status: false, message: `${field} is required` });
      }
    }
    const isUserExist = await User.findUserByEmail(req.body.email);
    if (isUserExist) {
      return res.status(409).json({ status: false, message: 'This user is already exists.Email must be unique.' });
    }
    function generateRandomPassword(length = 8) {
      const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      let password = '';
      for (let i = 0; i < length; i++) {
          password += characters.charAt(Math.floor(Math.random() * characters.length));
      }
      return password;
  }
  
  const randomPassword = generateRandomPassword();
  console.log("Generated Password:", randomPassword);
    // Hash the random password
    const hashedPassword = await bcrypt.hash(randomPassword, 10);
    req.body.password = hashedPassword;

    const userId = await User.createEmployee(req.body);

    const token = jwt.sign(
      { id: userId, email: req.body.email },
      JWT_SECRET_KEY,
      { expiresIn: "1h" }
    );
    console.log("token", token);
    // Send email to user
    await sendUserCredentialsEmail(
      req.body.email,
      req.body.first_name,
      randomPassword
    );

    res
      .status(201)
      .json({
        status: true,
        message: "User registered successfully",
        id: userId,
        token,
      });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};



// Function to send email
const sendUserCredentialsEmail = async (userEmail, userName, password) => {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      requireTLS: true,
      auth: {
        user: "serialcoder90@gmail.com",
        pass: "kojz escm eaxw chod",
      },
    });
    const mailOptions = {
      from: "serialcoder90@gmail.com",
      to: userEmail,
      subject: "User credentials mail from Inurum Technologies",
      html: `<p>Hello <b>${userName}</b>,</p>
             <p>Your account has been created successfully. Here are your login details:</p>
             <p><b>Email:</b> ${userEmail}</p>
             <p><b>Password:</b> ${password}</p>
             <p><b>Login Link:</b> <a href="https://attendance.inurum.com/login" style="color: blue; text-decoration: underline;">Click here to login</a></p>
             <p>Thank you for joining us!</p>`,
    };

    await transporter.sendMail(mailOptions);
    console.log("Email sent successfully to", userEmail);
  } catch (error) {
    console.error("Error sending email:", error);
  }
};


exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
console.log("email",req.body.email)
console.log("password",req.body.password)
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required" });
    }

    // Fetch user by email
    const user = await User.getUserByEmail(email);

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    if (!user.password) {
      return res
        .status(500)
        .json({
          success: false,
          message: "User password is missing in database",
        });
    }

    // Compare provided password with stored hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password" });
    }

    // Set default permissions based on role
    let permissions = [];
    if (user.role === 1) {
      permissions = [];
    } else if (user.role === 3) {
      permissions = [];
    } else if (user.role === 2) {
      permissions = await User.getUserPermissions(user.user_id_PK);
    }

    // Generate JWT Token
    const token = jwt.sign(
      { userId: user.id, role: user.role, permission: permissions },
      JWT_SECRET_KEY,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        userId: user.user_id_PK,
        first_name: user.first_name,
        last_name: user.last_name,
        email: user.email,
        token: token,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};


exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const {
       mobile_number, country_code,
      email,first_name, last_name, 
    } = req.body;

    if (email) {
      return res.status(400).json({ error: "You are not allowed to update email" });
    }

    const findUser = await User.getUserByUserId(id);
    if (!findUser) {
      return res.status(400).json({ status: false, message: "User not found" });
    }

    const updatedUserData = {
      mobile_number: mobile_number || findUser.mobile_number,
      country_code: country_code || findUser.country_code,
      first_name: first_name || findUser.first_name,
      last_name: last_name || findUser.last_name,
     
    };

    const updatedUser = await User.updateUserData(
      id, 
      updatedUserData.mobile_number, 
      updatedUserData.country_code, 
      updatedUserData.first_name, 
      updatedUserData.last_name
    );
    
    return res.json({ status: true, message: "User updated successfully", data: updatedUser });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



exports.deleteUser = async (req, res) => {
  try {
    const { user_id } = req.params;
    if (!user_id) {
      return res.status(400).json({ status: false, message: "User ID is required" });
    }

    const isDeleted = await User.deleteUser(user_id);
    if (!isDeleted) {
      return res.status(400).json({ status: false, message: "User not found or already deleted" });
    }

    res.status(200).json({ status: true, message: "User deleted successfully" });

  } catch (err) {
    return res.status(500).json({ status: false, message: err.message });
  }
};



exports.pivotLogin=async(req,res)=>{

const password =  await bcrypt.hash("Ixora123#", 10);

}



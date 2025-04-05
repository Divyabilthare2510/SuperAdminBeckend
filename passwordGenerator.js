const bcrypt = require("bcryptjs");
const password = "123456";
const saltRounds = 10;

// Hash a password
generatePassword();
async function generatePassword() {
  const hashedPassword = await bcrypt.hash(password, 10);
  console.log("Hashed Password :" + hashedPassword);
}

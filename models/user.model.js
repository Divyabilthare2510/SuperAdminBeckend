const db = require('../config/database');

class User {

  static async getAllUsers() {
    const [users] = await db.query(`
      SELECT * from tbl_user 
    `);
    const [[{ total }]] = await db.query(`SELECT COUNT(*) AS total FROM tbl_user`);

    return { users, total };
  }


  static async getUserById(user_id_PK) {
    const [rows] = await db.query(
      `
      SELECT 
        u.*, 
        d.device_name, 
        d.model_no, 
        o.organization_name, 
        des.designation_name,
        dep.department_name
      FROM tbl_user u
      LEFT JOIN tbl_devices d ON u.devices_id_FK = d.devices_id_PK
      LEFT JOIN tbl_organization o ON u.organization_id_FK = o.organization_id_PK
      LEFT JOIN tbl_designation des ON u.designation_id_FK = des.designation_id_PK
      LEFT JOIN tbl_department dep ON u.department_id_FK = dep.department_id_PK
      WHERE u.user_id_PK = ?
      `,
      [user_id_PK]
    );
    return rows[0]; // Return the first matching user
  }


  static async findUserByEmail(email) {
  
    const [rows] = await db.query(
      `SELECT user_id_PK FROM tbl_user WHERE email = ? LIMIT 1`,
      [email]
    );

    console.log("[rows]",rows.length > 0)
    return rows.length > 0 ? rows[0] : null;
  }

  static async findUserByUserId(user_id) {
    console.log("Find user by user id", user_id);
    const [rows] = await db.query(
      `SELECT user_id_PK, password FROM tbl_user WHERE user_id_PK=? LIMIT 1`,
      [user_id]
    );
    return rows.length > 0 ? rows[0] : null; // Return user or null if not found
  }


  static async changePassword(user_id, new_password) {
    console.log("Updating password for user:", user_id);
    const [result] = await db.query(
      `UPDATE tbl_user SET password=? WHERE user_id_PK=?`,
      [new_password, user_id]
    );
    return result;
  }
  static async createEmployee({
    first_name, last_name, password, email,
    role, mobile_number
  }) {
    const [result] = await db.query(
      `INSERT INTO tbl_user (
        first_name, last_name, password, email,
        role, mobile_number
      ) VALUES (?, ?, ?, ?, ?, ?)`,  // Removed extra comma
      [
        first_name, last_name, password, email,
        role, mobile_number
      ]
    );
    return result.insertId;
  }
  


  static async findUserByEmail(email) {
    const [rows] = await db.query('SELECT user_id_PK FROM tbl_user WHERE email = ?', [email]);
    return rows.length > 0 ? rows[0] : null;
  }


static async getUserByUserId(id){
  const [rows] = await db.query('SELECT * FROM tbl_user WHERE  user_id_PK= ?', [id]);
  return rows[0];
}

static async updateUserData(user_id,updatedMobileNumber, updatedCountryCode,updatedFirstName,updatedLastName){
  console.log("user id for update user",user_id)


    const query = `
      UPDATE tbl_user 
      SET mobile_number= ? ,country_code= ? ,first_name  = ?,last_name = ?
      WHERE user_id_PK=${user_id}
    `;

    const values = [updatedMobileNumber, updatedCountryCode,updatedFirstName,updatedLastName];

    const [result] = await db.query(query, values);
    console.log("Update result:", result);

    if(result){
      const [rows] = await db.query('SELECT * FROM tbl_user WHERE  user_id_PK= ?', [user_id]);
      return rows[0];
    }
}

  // Fetch user details 
  static async getUserByEmail(email) {
    const query = `SELECT user_id_PK, first_name, last_name, email, password, role FROM tbl_user WHERE email = ?`;
    const [rows] = await db.execute(query, [email]);

    if (rows.length === 0) {
      return null;
    }

    return rows[0];
  }


  static async getUserPermissions(userId) {
    if (!userId) {
      console.error("Error: userId is undefined in getUserPermissions()");
      return [];
    }

    const query = `
      SELECT up.module_id_FK AS module_id, m.module_name AS module_name, up.permission
FROM tbl_user_permissions AS up
INNER JOIN tbl_modules AS m ON up.module_id_FK = m.module_id_PK
WHERE up.user_id_FK = ?;`;

    const [rows] = await db.execute(query, [userId]);
    return rows;
  }



  static async deleteUser(id) {
    const [result] = await db.query('DELETE FROM tbl_user WHERE id = ?', [id]);
    return result.affectedRows;
  }




  static async getUsersWithBirthdayToday(id) {
    console.log('fddgfgfh')
  }


  ////////////////////////////////////pivot//////////




  static async findUserById(user_id_PK) {
    const [rows] = await db.query('SELECT * FROM tbl_user WHERE user_id_PK = ?', [user_id_PK]);
    return rows[0];
  }

  static async findUserByEmail(email) {
    const [rows] = await db.query(
      `SELECT user_id_PK FROM tbl_user WHERE email = ? LIMIT 1`,
      [email]
    );
    return rows.length > 0 ? rows[0] : null;
  }

  static async createPivot({ email, password, first_name, last_name, organization_name }) {
    const [result] = await db.query(
      `INSERT INTO tbl_user (email, password, first_name, last_name, role, is_pivot_account)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [email, password, first_name, last_name, 1, 1]
    );
  
    if (!result.insertId) {
      throw new Error("User creation failed");
    }
  
    const [resultOrg] = await db.query(
      `INSERT INTO tbl_organization (organization_name) VALUES (?)`,
      [organization_name]
    );
  
    if (!resultOrg.insertId) {
      throw new Error("Organization creation failed");
    }
  
    const orgId = resultOrg.insertId;
    console.log("Org ID:", orgId);
    console.log("User ID:", result.insertId);
  
    await db.query(
      `UPDATE tbl_user SET organization_id_FK = ? WHERE user_id_PK = ?`,
      [orgId, result.insertId]
    );
  
    return result.insertId;
  }
  

  static async updatePivot(user_id_PK, updates) {
    const fields = Object.keys(updates);
    const values = Object.values(updates);
    const query = `UPDATE tbl_user SET ${fields.map(f => `${f} = ?`).join(', ')} WHERE user_id_PK = ?`;
    values.push(user_id_PK);
    const [result] = await db.query(query, values);
    return result.affectedRows;
  }


  static async editProfilePicture(user_id, imageUrl){
    try {
      console.log("imageUrl", imageUrl);
      console.log("user_id", user_id);
      const query = `UPDATE tbl_user SET user_profile_img = ? WHERE user_id_PK = ?`;
  
      console.log(query);
      const [result] = await db.execute(query, [imageUrl, user_id]); 
      console.log("result.affectedRows",result.affectedRows)
  
      return result.affectedRows>0;
    } catch (error) {
      console.error("Database error:", error);
      return 0; // Prevent infinite loop
    }
  };
  


  static async forgetPassword(email, password) {
    console.log("Email for forget password:", email);
    console.log("New password:", password);
      const query = `UPDATE tbl_user SET password = ? WHERE email = ?`;
      const [result] = await db.query(query, [password, email]);
      return result.affectedRows > 0;
  }

}




module.exports = User;


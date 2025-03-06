const db = require('../config/database');


class Licence {
    // Get all devices
    static async getAllDevices() {
      const [rows] = await db.query('SELECT * FROM tbl_licence_details');
      return rows;
    }

static async getPlanList(){
const[rows]=await db.query('SELECT * FROM tbl_plan');
return rows;

}
static async getPlanByName(plan_name) {
  const [rows] = await db.query(`SELECT * FROM tbl_plan WHERE plan_name = ? LIMIT 1`, [plan_name]);
  return rows.length > 0 ? rows[0] : null; // Return existing plan or null if not found
}

  // Create a new device
  static async createPlan({ plan_name,licence_count, sub_total_price, tax,plan_validity}) {
   
    const [result] = await db.query(
      `INSERT INTO tbl_plan (plan_name, licence_count, sub_total_price,tax, plan_validity) VALUES (?, ?, ?, ?,?)`,
      [plan_name, licence_count, sub_total_price, tax, plan_validity]
    );
    return result.affectedRows;
  }

    static async checkPlan(plan_id_FK) {
      const [result] = await db.query(
          `SELECT licence_count FROM tbl_plan WHERE plan_id_PK = ?`,
          [plan_id_FK]
      );
      return result; // Ensure this is an array
  }
  


  static async issuePlan({organization_id,plan_id,sub_total,tax,licence_count}){
console.log("organization_id,plan_id,sub_total,tax,licence_count",organization_id,plan_id,sub_total,tax,licence_count)
const [result]=await db.query(`INSERT into tbl_subscription (organization_id_FK,plan_id_FK,sub_total_price,tax,licence_count) values (?,?,?,?,?)`,
  [organization_id,plan_id,sub_total,tax,licence_count]
);
return result.affectedRows;

  }
//   static async checkLicenceAvailable(plan_id_FK) {
//     const [result] = await db.query(
//         `SELECT COUNT(*) AS active_count FROM tbl_licence_details WHERE plan_id_FK = ? AND is_active = 1`,
//         [plan_id_FK]
//     );
//     return result.length ? result[0] : { active_count: 0 };
// }

//     static async acquireLicence({ organization_id_FK, plan_id_FK, expiry_date, asigned_to, licence_key, activate_date }) {
//       try {
//         const [result] = await db.query(
//           `INSERT INTO tbl_licence_details (organization_id_FK, plan_id_FK, expiry_date, asigned_to, licence_key, activate_date, is_active) 
//            VALUES (?, ?, ?, ?, ?, ?, 1)`,
//           [organization_id_FK, plan_id_FK, expiry_date, asigned_to, licence_key, activate_date]
//         );
//         return result;
//       } catch (error) {
//         console.error("Database error:", error);
//         throw new Error("Failed to acquire licence");
//       }
//     }
}
module.exports = Licence
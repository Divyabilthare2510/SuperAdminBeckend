const db = require('../config/database');
const { v4: uuidv4 } = require("uuid");

class Licence {
    // Get all devices

    
    static async getAllLicence() {
      const [rows] = await db.query(`SELECT l.* ,p.plan_name as plan_name,o.organization_name FROM tbl_licence_details as l
        left join tbl_plan p on l.plan_id_FK=p.plan_id_PK 
        left join tbl_organization o on l.organization_id_FK=o.organization_id_PK order by created_at DESC
        `);
      return rows;
    }

    static async getAllSubscriptions() {
      const [rows] = await db.query(`SELECT s.* ,p.plan_name as plan_name,o.organization_name FROM tbl_subscription as s
        left join tbl_plan p on s.plan_id_FK=p.plan_id_PK 
        left join tbl_organization o on s.organization_id_FK=o.organization_id_PK order by created_at DESC
        `);
      return rows;
    }

static async getPlanList(){
const[rows]=await db.query('SELECT * FROM tbl_plan ORDER BY created_at DESC');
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
  


//   static async issuePlan({organization_id,plan_id,sub_total,tax,licence_count,validity_in_days}){
// console.log("organization_id,plan_id,sub_total,tax,licence_count",organization_id,plan_id,sub_total,tax,licence_count)
// const [result]=await db.query(`INSERT into tbl_subscription (organization_id_FK,plan_id_FK,sub_total_price,tax,licence_count,validity_in_days) values (?,?,?,?,?,?)`,
//   [organization_id,plan_id,sub_total,tax,licence_count,validity_in_days]
// );
// return result.affectedRows;

//   }



static async issuePlan({ organization_id, plan_id, sub_total, tax, licence_count, validity_in_days }) {
    console.log("organization_id,plan_id,sub_total,tax,licence_count", organization_id, plan_id, sub_total, tax, licence_count);

    const conn = await db.getConnection();
    try {
        await conn.beginTransaction();

        // Insert into tbl_subscription
        const [result] = await conn.query(
            `INSERT INTO tbl_subscription (organization_id_FK, plan_id_FK, sub_total_price, tax, licence_count, validity_in_days) VALUES (?, ?, ?, ?, ?, ?)`,
            [organization_id, plan_id, sub_total, tax, licence_count, validity_in_days]
        );

        if (result.affectedRows === 0) throw new Error("Subscription creation failed");

        // Generate and insert licences
        const activateDate = new Date();
        const expiryDate = new Date();
        expiryDate.setDate(activateDate.getDate() + validity_in_days);
        
        const insertLicences = [];
        for (let i = 0; i < licence_count; i++) {
          const licenceKey = uuidv4();
            insertLicences.push([
                organization_id,
                plan_id,
                activateDate,
                expiryDate,
                1,
                null, 
                licenceKey
            ]);
        }

        await conn.query(
            `INSERT INTO tbl_licence_details (organization_id_FK, plan_id_FK, activate_date, expiry_date, is_active, assigned_to_user_id, licence_key) VALUES ?`,
            [insertLicences]
        );

        await conn.commit();
        return result.affectedRows;
    } catch (error) {
        await conn.rollback();
        console.error("Error issuing plan:", error);
        throw error;
    } finally {
        conn.release();
    }
}


  static async activatePlan(plan_id) {
    console.log("plan_id:", plan_id);
  
    const [result] = await db.query(
      `UPDATE tbl_plan SET is_active = 1 WHERE plan_id_PK = ?`,
      [plan_id] // Use parameterized query to prevent SQL injection
    );
  
    return result.affectedRows > 0; // Return true if any row was updated
  }

  static async inActivatePlan(plan_id) {
    console.log("plan_id:", plan_id);
  
    const [result] = await db.query(
      `UPDATE tbl_plan SET is_active = 0 WHERE plan_id_PK = ?`,
      [plan_id] // Use parameterized query to prevent SQL injection
    );
  
    return result.affectedRows > 0; // Return true if any row was updated
  }
  

  static async GetOrgByTenantId(tenant_id_organization){
    const  [result]=await db.query(`select * from tbl_organization where tenant_id=${tenant_id_organization}`)
   console.log("GetOrgByTenantId",result)
    return result;
  }
// Check if active licence is available
static async checkLicenceAvailable(organization_id) {
  const [result] = await db.query(
      `SELECT COUNT(*) AS active_licence_count 
       FROM tbl_licence_details 
       WHERE organization_id_FK = ? AND is_active = 1`,
      [organization_id]
  );

  console.log("checkLicenceAvailable",result)
  return result.length ? result[0] : { active_count: 0 };
}

// Get the first available active licence
static async getAvailableLicence(organization_id) {
  const [result] = await db.query(
      `SELECT licence_key ,expiry_date
       FROM tbl_licence_details 
       WHERE organization_id_FK = ? AND is_active = 1 
       LIMIT 1`,
      [organization_id]
  );
  return result.length ? result[0] : null;
}

// Assign the available licence to a user
static async assignLicenceToUser(user_id,user_name,email,licence_key) {
  const [result] = await db.query(
      `UPDATE tbl_licence_details 
       SET is_active = 0, 
           assigned_to_user_id = ?, 
           assigned_to_user_name = ?,
           assigned_to_user_email = ?,
           acquire_date = CURDATE() 
       WHERE licence_key = ?`,
      [user_id,user_name,email,licence_key]
  );

  return result.affectedRows > 0;
}
// Fetch the full row details of the assigned licence
static async getAssignedLicenceDetails(licence_key) {
  const [result] = await db.query(
      `SELECT * 
       FROM tbl_licence_details 
       WHERE licence_key = ?`,
      [licence_key]
  );
  return result.length ? result[0] : null;
}
}
module.exports = Licence
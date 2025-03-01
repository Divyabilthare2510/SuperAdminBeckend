const db = require('../config/database');


class Licence {
    // Get all devices
    static async getAllDevices() {
      const [rows] = await db.query('SELECT * FROM tbl_licence');
      return rows;
    }



      // Create a new device
  static async createLicence({ total_licence_count, expiry_date, organization_id_FK}) {
    const [result] = await db.query(
      `INSERT INTO tbl_licence (total_licence_count, expiry_date, organization_id_FK) VALUES (?, ?, ?)`,
      [total_licence_count, expiry_date, organization_id_FK]
    );
    return result.insertId;
  }

}
module.exports = Licence
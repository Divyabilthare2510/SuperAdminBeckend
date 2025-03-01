const db = require('../config/database');

class Device {
  // Get all devices
  static async getAllDevices() {
    const [rows] = await db.query('SELECT * FROM tbl_devices');
    return rows;
  }

  static async getAllDevices() {
    const [rows] = await db.query(`
      SELECT 
        d.*, 
        o.organization_name, 
        o.address,
        o.GST
      FROM tbl_devices d
      LEFT JOIN tbl_organization o ON d.organization_id_FK = o.organization_id_PK
    `);
    return rows;
  }
  

  // ✅ Fix: Make sure method name is correct
  static async getDeviceById(id) {
    const [rows] = await db.query(
      `
      SELECT 
        d.*, 
        o.organization_name, 
        o.address, 
        o.GST
      FROM tbl_devices d
      LEFT JOIN tbl_organization o ON d.organization_id_FK = o.organization_id_PK
      WHERE d.devices_id_PK = ?
      `, 
      [id]
    ); 
    return rows[0]; // Return the first matching device
  }
  
  // Check if IMEI exists
  static async findDeviceByIMEI(IMEI) {
    const [rows] = await db.query('SELECT id FROM tbl_devices WHERE IMEI = ? LIMIT 1', [IMEI]);
    return rows.length > 0 ? rows[0] : null;
  }


  // Create a new device
  static async createDevice({ device_name, model_no, IMEI, unique_id }) {
    const [result] = await db.query(
      `INSERT INTO tbl_devices (device_name, model_no, IMEI, unique_id) VALUES (?, ?, ?, ?)`,
      [device_name, model_no, IMEI, unique_id]
    );
    return result.insertId;
  }

  // Update device
  static async updateDevice(id, updates) {
    const { device_name, model_no, IMEI, unique_id } = updates;
    const [result] = await db.query(
      `UPDATE tbl_devices SET device_name = ?, model_no = ?, IMEI = ?, unique_id = ?, modified_at = NOW() WHERE id = ?`,
      [device_name, model_no, IMEI, unique_id, id]
    );
    return result.affectedRows;
  }

  // Delete device
  static async deleteDevice(id) {
    const [result] = await db.query('DELETE FROM tbl_devices WHERE id = ?', [id]);
    return result.affectedRows;
  }
}

// ✅ Ensure the class is exported
module.exports = Device;

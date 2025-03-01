const db = require('../config/database');

class Organization{
    static async getAllOrganization() {
        const [rows] = await db.query('SELECT * FROM tbl_organization');
        return rows;
      }


      static async getOrganizationById(organization_id_PK){
        const[rows]=await db.query('SELECT * from tbl_organization where organization_id_PK=?',[organization_id_PK]);
        return rows[0];
      }
      
      static async createOrganization({organization_name,address,GST}){
     const [result]= await db.query(`Insert into tbl_organization (organization_name,address,GST) values (?,?,?)`,
   [
    organization_name,address,GST 
 ]
);
return result.insertId;
}

static async findOrganizationByName(organization_name)
 {
    const [rows] = await db.query(
      `SELECT organization_id_PK FROM tbl_organization WHERE organization_name = ? LIMIT 1`, 
      [organization_name]
    );
    return rows.length > 0 ? rows[0] : null;
  }

  
static async updateOrganization(organization_id_PK, updates) {
  const fields = Object.keys(updates);
  const values = Object.values(updates);
  const query = `UPDATE tbl_organization SET ${fields.map(f => `${f} = ?`).join(', ')} WHERE organization_id_PK = ?`;
  values.push(organization_id_PK);
  const [result] = await db.query(query, values);
  return result.affectedRows;
}





}

module.exports=Organization;
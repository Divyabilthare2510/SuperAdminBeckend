const db = require('../config/database');

class Organization{
    static async getAllOrganization() {
        const [rows] = await db.query('SELECT * FROM tbl_organization order by created_at DESC');
        return rows;
      }

      static async getOrganizationById(organization_id_PK) {
        const [rows] = await db.query('SELECT * FROM tbl_organization WHERE organization_id_PK = ?', [organization_id_PK]);
        console.log("rows[0]", rows[0]); 
        return rows.length > 0 ? rows[0] : null; 
    }
    

   
static async deleteOrganization(organization_id_PK) {
  const [result] = await db.query(
    'DELETE FROM tbl_organization WHERE organization_id_PK = ?',
    [organization_id_PK]
  );

  return result.affectedRows > 0;
}
      static async createOrganization({organization_name,address,GST,legal_name,PAN,office_address,tenant_id,workspace_id}){
        console.log("tenant_id",tenant_id)
     const [result]= await db.query(`Insert into tbl_organization (organization_name,address,GST,legal_name,PAN,office_address,tenant_id,workspace_id) values (?,?,?,?,?,?,?,?)`,
   [
    organization_name,address,GST,legal_name,PAN,office_address,tenant_id,workspace_id
 ]
);
return result.insertId;
}



// Get organization details by ID
static async getOrganizationById(organization_id_PK) {
  const [rows] = await db.query(
    `SELECT * FROM tbl_organization WHERE organization_id_PK = ?`, 
    [organization_id_PK]
  );
  return rows[0]; // Return the first matching organization
}

// Get organization details by ID
static async findOrganizationByName(organization_name) {
  const [rows] = await db.query(
    `SELECT * FROM tbl_organization WHERE organization_name = ?`, 
    [organization_name]
  );
  return rows[0]; // Return the first matching organization
}

static async IsTenantUnique(tenant_id){
  const [result]=await db.query(`select *  from tbl_organization where tenant_id =${tenant_id}`);

  return result.affectedRows>0;
}


static async getTenantId(workspaceId){
  const [result]=await db.query(`select tenant_id from tbl_organization where workspace_id ='${workspaceId}'`);
  console.log("result",result[0]);
  return result[0];
}


// Update organization details
static async updateOrganization(organization_id_PK, updatedOrganizationData) {
  const query = `
    UPDATE tbl_organization 
    SET 
      organization_name = ?, 
      address = ?, 
      GST = ?, 
      legal_name = ?, 
      PAN = ?, 
      office_address = ?
    WHERE organization_id_PK = ?
  `;

  const values = [
    updatedOrganizationData.organization_name,
    updatedOrganizationData.address,
    updatedOrganizationData.GST,
    updatedOrganizationData.legal_name,
    updatedOrganizationData.PAN,
    updatedOrganizationData.office_address,
    organization_id_PK
  ];

  const [result] = await db.execute(query, values);
  return result.affectedRows;
}




}

module.exports=Organization;
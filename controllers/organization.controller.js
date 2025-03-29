const Organization=require('../models/organization.model')


exports.getAllOrganization = async (req, res) => {
    try {
      const organization = await Organization.getAllOrganization();
      res.status(200).json({ status: true, message: organization,data:organization});
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  
  exports.createOrganization=async(req,res)=>{
    try {


        const {organization_name,address,GST,legal_name,PAN,office_address,workspace_id,tenant_id}=req.body;
     
          if (!req.body.organization_name ||!req.body.address ||!req.body.workspace_id ) {
            return res.status(400).json({ status: false, message: `Organization name, workspace id and address is required` });
          }

          const unique_tenant_id= Math.floor(Math.random() * (999999999999 - 100000000000 + 1)) + 100000000000;

          const IsTenantUnique=await Organization.IsTenantUnique(unique_tenant_id);
          console.log("IsTenantUnique",IsTenantUnique)
          if(IsTenantUnique){

            return res.status(409).json({status:false,message:"Tenant id must be unique."})
          }
         req.body.tenant_id=unique_tenant_id;
        const existingOrganization = await Organization.findOrganizationByName(req.body.organization_name);
        if (existingOrganization) {
          return res.status(409).json({ status: false, message: 'This organization is already exists' });
        }
        const organizationId = await Organization.createOrganization(req.body);
        res.status(200).json({ status: true, message: 'Organization register successfully', id: organizationId });
      } catch (err) {
        res.status(500).json({ status: false, message: err.message });
      }
  }


  exports.getOrganizationById = async (req, res) => {
    try {
      const organization = await Organization.getOrganizationById(req.params.organization_id_PK);
      if (!organization) return res.status(404).json({ message: 'Organization not found' });
      res.status(200).json({ status: true, data: organization});
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };


  exports.updateOrganization = async (req, res) => {
    try {
        const { organization_name, address, GST, legal_name, PAN, office_address } = req.body;
        const organization_id_PK = req.params.organization_id_PK;

        // Fetch existing organization details
        let existingOrg = await Organization.getOrganizationById(organization_id_PK);
        if (!existingOrg) {
            return res.status(404).json({ status: false, message: "Organization not found" });
        }

      
        // Ensure updated values exist (use existing data if not provided)
        const updatedOrganizationData = {
            organization_name:existingOrg.organization_name,
            address: address || existingOrg.address,
            GST: GST || existingOrg.GST,
            legal_name: legal_name || existingOrg.legal_name,
            PAN: PAN || existingOrg.PAN,
            office_address: office_address || existingOrg.office_address
        };

        // Update organization in DB
        const updatedRows = await Organization.updateOrganization(organization_id_PK, updatedOrganizationData);

        if (!updatedRows) {
            return res.status(404).json({ status: false, message: "Organization not updated" });
        }

        res.status(200).json({ status: true, message: "Organization updated successfully" });
    } catch (err) {
        res.status(500).json({ status: false, message: err.message });
    }
};



exports.deleteOrganization = async (req, res) => {
  try {
    const { organization_id_PK } = req.params;
    if (!organization_id_PK) {
      return res.status(400).json({ status: false, message: "Organization ID is required" });
    }

    const isDeleted = await Organization.deleteOrganization(organization_id_PK);
    if (!isDeleted) {
      return res.status(400).json({ status: false, message: "Organization not found or already deleted" });
    }

    res.status(200).json({ status: true, message: "Organization deleted successfully" });

  } catch (err) {
    return res.status(500).json({ status: false, message: err.message });
  }
};

exports.getTenantId=async(req,res)=>{
  try{
    const workspaceId=req.body.workspaceId;

  const getTenantId=await Organization.getTenantId(workspaceId)

  console.log('getTenantId',getTenantId)
  if (!getTenantId) {
    return res.status(400).json({ status: false, message: "For this workspace Id there is no organization exist" });
  }

  res.status(200).json({ status: true, message: "Tenant id fetched successfully" ,data:getTenantId});

} catch (err) {
  return res.status(500).json({ status: false, message: err.message });
}
}


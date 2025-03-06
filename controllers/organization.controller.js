const Organization=require('../models/organization.model')


exports.getAllOrganization = async (req, res) => {
    try {
      const organization = await Organization.getAllOrganization();
      res.status(200).json({ status: true, message: organization,data:organization});
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
  
  exports.getOrganizationById = async (req, res) => {
    try {
      const organization = await Organization.getOrganizationById(req.params.organization_id_PK);
      if (!organization) return res.status(404).json({ message: 'Organization not found' });
      res.status(200).json({ status: true, message: organization});
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  exports.createOrganization=async(req,res)=>{
    try {
        const requiredFields = [
          'organization_name','address','GST'
        ];
        
        for (const field of requiredFields) {
          if (!req.body[field]) {
            return res.status(400).json({ status: false, message: `${field} is required` });
          }
        }
        const existingOrganization = await Organization.findOrganizationByName(req.body.organization_name);
        if (existingOrganization) {
          return res.status(400).json({ status: false, message: 'This organization is already exists' });
        }
        const organizationId = await Organization.createOrganization(req.body);
        res.status(200).json({ status: true, message: 'Organization register successfully', id: organizationId });
      } catch (err) {
        res.status(500).json({ status: false, message: err.message });
      }
  }



  exports.updateOrganization = async (req, res) => {
    try {
        const updates = req.body;

        if (updates.organization_name) {
            const existingOrg = await Organization.findOrganizationByName(updates.organization_name);

            if (existingOrg && existingOrg.organization_id_PK !== req.params.id) {
                return res.status(400).json({ status: false, message: "Organization name cannot be changed or already exists." });
            }
        }

        const updatedRows = await Organization.updateOrganization(req.params.id, updates);

        if (!updatedRows) return res.status(404).json({ message: 'Organization not found' });

        res.status(200).json({ status: true, message: "Organization updated successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
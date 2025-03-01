const Licence = require('../models/licence.model');

// Get all devices
exports.getAllLicence = async (req, res) => {
  try {
    const devices = await Licence.getAllDevices();
    res.status(200).json({ status: true, message: "Licence list found successfully", data: devices });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};


exports.createLicence=async(req,res)=>{
    try{
        const requiredFields = ['total_licence_count', 'expiry_date', 'organization_id_FK'];
    
        for (const field of requiredFields) {
          if (!req.body[field]) {
            return res.status(400).json({ status: false, message: `${field} is required` });
          }
        }
    
        const licence = await Licence.createLicence(req.body);
        res.status(201).json({ status: true, message: 'Licence added successfully',data: licence });
      } catch (err) {
        res.status(500).json({ status: false, message: err.message });
      }
}

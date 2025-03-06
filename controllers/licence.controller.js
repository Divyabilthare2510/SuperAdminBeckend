const Licence = require('../models/licence.model');
const { v4: uuidv4 } = require("uuid");
// Get all devices
exports.getAllLicence = async (req, res) => {
  try {
    const devices = await Licence.getAllDevices();
    res.status(200).json({ status: true, message: "Licence list found successfully", data: devices });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};
exports.getPlanList=async(req,res)=>{
try{
  const plan=await Licence.getPlanList();
  res.status(200).json({status:false,messaage:"Plan list found successfully",data:plan})
}catch(err){
  res.status(500).json({ status: false, message: err.message });
}
}
exports.createPlan = async (req, res) => {
  try {
    // Required fields validation
    const requiredFields = ["plan_name", "licence_count", "sub_total_price", "tax","plan_validity"];
    for (const field of requiredFields) {
      if (!req.body[field]) {
        return res.status(400).json({ status: false, message: `${field} is required` });
      }
    }
    // Check if plan_name already exists in tbl_plan
    const existingPlan = await Licence.getPlanByName(req.body.plan_name);
    if (existingPlan) {
      return res.status(409).json({ status: false, message: "Plan name already exists" });
    }
    // Move database operation outside the loop
    const plan = await Licence.createPlan(req.body);
    console.log("plan",plan)
    if (!plan) {
      return res.status(400).json({ status: false, message: "Plan not added" });
    }
    return res.status(201).json({ status: true, message: "Plan added successfully", data: plan});

  } catch (err) {
   
      return res.status(500).json({ status: false, message: err.message });
  }
};
exports.issuePlan=async(req,res)=>{
  try{
    const requireFields=["organization_id","plan_id","sub_total","tax","licence_count"];
    for(const field of requireFields){
      if(!req.body[field]){
        return res.status(400).json({status:false,message:`${field} is required`})
      }
      const plan=await Licence.issuePlan(req.body);
      if(!plan){
        return res.status(400).json({status:false,message:"Licence not issued"})
      }
      res.status(200).json({status:true,message:"Licence issued successfully.",data:plan})
    }
  }catch(error){
    return res.status(500).json({status:false,message:error.message})
  }
}


exports.acquireLicence = async (req, res) => {
  try {
      const requiredFields = ["organization_id_FK", "plan_id_FK", "expiry_date", "asigned_to"];

      for (const field of requiredFields) {
          if (!req.body[field]) {
              return res.status(400).json({ status: false, message: `${field} is required` });
          }
      }
      const { organization_id_FK, plan_id_FK, expiry_date, asigned_to } = req.body;
      // Get the max licence count for the plan
      const plan = await Licence.checkPlan(plan_id_FK);

      if (!plan || plan.length === 0) {
          return res.status(400).json({ status: false, message: "Invalid plan ID" });
      }

      const licence_count = plan[0].licence_count; // Extract licence_count correctly

      // Check active licences for this plan
      const activeLicences = await Licence.checkLicenceAvailable(plan_id_FK);
      const activeCount = activeLicences.active_count || 0; // Extract active_count safely

      console.log(`Licence Limit: ${licence_count}, Active Licences: ${activeCount}`);

      if (activeCount >= licence_count) {
          return res.status(400).json({ 
              status: false, 
              message: `No active licences available for this plan. Limit: ${licence_count}, Used: ${activeCount}`
          });
      }

      // Generate a new licence key
      const licence_key = uuidv4();
      const activate_date = new Date();

      // Acquire the licence
      const acquireLicence = await Licence.acquireLicence({
          organization_id_FK,
          plan_id_FK,
          expiry_date,
          asigned_to,
          licence_key,
          activate_date
      });

      if (!acquireLicence || acquireLicence.affectedRows === 0) {
          return res.status(400).json({ status: false, message: "Licence not acquired for user" });
      }

      res.status(200).json({ status: true, message: "Licence acquired successfully" });

  } catch (err) {
      console.error("Error acquiring licence:", err);
      res.status(500).json({ status: false, message: err.message });
  }
};

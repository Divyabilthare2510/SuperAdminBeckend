const Licence = require('../models/licence.model');
// Get all devices







exports.getLicenceList=async (req, res)=>{
  try {
    const subscriptions = await Licence.getAllLicence();
   return  res.status(200).json({ status: true, message: "Licence list found successfully", data: subscriptions });
  } catch(err){
    return res.status(500).json({ status: false, message: err.message });
  }
}
exports.createLicence=async(req,res)=>{
  try{
      const{organization_id_FK,plan_id_FK,activate_date,expiry_date,licence_key}=req.body;




  }catch(err){
    return res.status(500).json({status:false,message:err.message})
  }
}

exports.getAllSubscription=async (req, res)=>{
  try {
    const subscriptions = await Licence.getAllSubscriptions();
   return  res.status(200).json({ status: true, message: "Subscription plan list found successfully", data: subscriptions });
  } catch(err){
    return res.status(500).json({ status: false, message: err.message });
  }
}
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
exports.issuePlan = async (req, res) => {
  try {
    const requiredFields = ["organization_id", "plan_id", "sub_total", "tax", "licence_count","validity_in_days"];

    // Check for missing fields
    for (const field of requiredFields) {
      if (!req.body[field]) {
        return res.status(400).json({ status: false, message: `${field} is required` });
      }
    }

    // Issue plan after validation
    const plan = await Licence.issuePlan(req.body);
    if (!plan) {
      return res.status(400).json({ status: false, message: "Licence not issued" });
    }

    // Send response only once
    return res.status(200).json({ status: true, message: "Licence issued successfully.", data: plan });

  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};


exports.activatePlan=async(req,res)=>{
  try{
    const plan_id=req.params.plan_id;
    const activate=await Licence.activatePlan(plan_id)

    if(!activate){
      return res.send(400).json({status:false,message:"plan not activate"})
    }
    return res.status(200).json({status:true,messsage:"plan activate successfully"})
    
  }
  catch(err){
    return res.status(500).json({status:false,message:err.message})
  }
}

exports.inActivatePlan=async(req,res)=>{
  try{
    const plan_id=req.params.plan_id;
    const activate=await Licence.inActivatePlan(plan_id)

    if(!activate){
      return res.send(400).json({status:false,message:"plan not in activate"})
    }
    return res.status(200).json({status:true,messsage:"plan in-activate successfully"})
    
  }
  catch(err){
    return res.status(500).json({status:false,message:err.message})
  }
}



exports.acquireLicence = async (req, res) => {
  try {
      const { tenant_id_organization } = req.params;
     

   
      const getOrgByTenantId=await Licence.GetOrgByTenantId(tenant_id_organization)
      const organization_id=getOrgByTenantId[0].organization_id_PK
      if(!getOrgByTenantId){
        return res.status(400).json({staus:false,message:"Invalid tenant Id or There is no origanization exist for this tenant id."})
      }

      const isLicenceAvailable = await Licence.checkLicenceAvailable(organization_id);

      if (isLicenceAvailable.active_licence_count === 0) {
          return res.status(404).json({ status: false, message: "No active licences available." });
      }
      const availableLicence = await Licence.getAvailableLicence(organization_id);

      if (!availableLicence) {
          return res.status(404).json({ status: false, message: "No active licences found for this organization." });
      }
      return res.status(200).json({
          status: true,
          message: "Licence acquired successfully",
          data: availableLicence
      });

  } catch (err) {
      console.error(err);
      return res.status(500).json({ status: false, message: "Internal server error" });
  }
};



exports.issueLicence = async (req, res) => {
  try {
    
      const { user_id,user_name,email,licence_key } = req.body;

      if (!user_id ||!user_name||!email||!licence_key) {
          return res.status(400).json({ status: false, message: "User is,name and email is required." });
      }
      const isUpdated = await Licence.assignLicenceToUser(user_id,user_name,email,licence_key);

      if (!isUpdated) {
          return res.status(500).json({ status: false, message: "Failed to assign the licence." });
      }

      // Fetch the updated licence details
      const assignedLicence = await Licence.getAssignedLicenceDetails(licence_key);

      if (!assignedLicence) {
          return res.status(404).json({ status: false, message: "Failed to retrieve assigned licence details." });
      }

      return res.status(200).json({
          status: true,
          message: "Licence acquired successfully",
          data: assignedLicence
      });

  } catch (err) {
      console.error(err);
      return res.status(500).json({ status: false, message: "Internal server error" });
  }
};
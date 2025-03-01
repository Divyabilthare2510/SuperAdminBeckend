const Device = require('../models/device.model');

// Get all devices
exports.getAllDevices = async (req, res) => {
  try {
    const devices = await Device.getAllDevices();
    res.status(200).json({ status: true, message: "Device list found successfully", data: devices });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};

// Get device by ID
exports.getDeviceById = async (req, res) => {
    try {
      const device = await Device.getDeviceById(req.params.id);
      if (!device) return res.status(404).json({ status: false, message: 'Device not found' });
  
      res.status(200).json({ status: true, message: "Device information found", data: device });
    } catch (err) {
      res.status(500).json({ status: false, message: err.message });
    }
  };




// Create a new device
exports.createDevice = async (req, res) => {
  try {
    const requiredFields = ['device_name', 'model_no', 'IMEI', 'unique_id'];
    
    for (const field of requiredFields) {
      if (!req.body[field]) {
        return res.status(400).json({ status: false, message: `${field} is required` });
      }
    }

    // Check if IMEI already exists
    const existingDevice = await Device.findDeviceByIMEI(req.body.IMEI);
    if (existingDevice) {
      return res.status(400).json({ status: false, message: 'IMEI already exists' });
    }

    const deviceId = await Device.createDevice(req.body);
    res.status(201).json({ status: true, message: 'Device added successfully', id: deviceId });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
};

// Update device
// Update device
exports.updateDevice = async (req, res) => {
    try {
      const updatedRows = await Device.updateDevice(req.params.id, req.body); // Change to `id`
      if (!updatedRows) return res.status(404).json({ status: false, message: 'Device not found' });
  
      res.status(200).json({ status: true, message: 'Device updated successfully' });
    } catch (err) {
      res.status(500).json({ status: false, message: err.message });
    }
  };
  
  // Delete device
  exports.deleteDevice = async (req, res) => {
    try {
      const deletedRows = await Device.deleteDevice(req.params.id); // Change to `id`
      if (!deletedRows) return res.status(404).json({ status: false, message: 'Device not found' });
  
      res.status(200).json({ status: true, message: 'Device deleted successfully' });
    } catch (err) {
      res.status(500).json({ status: false, message: err.message });
    }
  };
  
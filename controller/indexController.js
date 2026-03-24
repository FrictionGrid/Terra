const ModbusService = require('../service/ModbusService');

function getData(req, res) {
  const data = ModbusService.readData();
  res.json(data);
}



module.exports = { getData };

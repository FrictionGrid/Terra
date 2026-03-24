const ModbusService = require('../service/ModbusService');

function getHome(req, res) {
  const data = ModbusService.home();
  res.render('home', data);
}

module.exports = { getHome };

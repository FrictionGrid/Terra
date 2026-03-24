function readData() {
  return {
    temperature: 25,
    humidity: 60,
    pressure: 1013,
    voltage: 220
  };
}

function home() {
  return {
   home : "การทดสอบ api "
  };
}


module.exports = { readData, home };
